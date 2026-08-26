import { Hono } from "hono";
import type { PostgresClient } from "@prisma/orm-postgres/runtime";
import type { Contract } from "../generated/prisma/contract";

export interface Db {
    listTransactions(params: {
        date?: string;
        limit: number;
        offset: number;
    }): Promise<unknown[]>;
    listAccounts(date: string): Promise<unknown[]>;
}

type PrismaDb = PostgresClient<Contract>;

function asDate(value: string): string {
    return value;
}

function dateString(value: string): string {
    return value;
}

function cents(value: string): bigint {
    const [whole, fraction = ""] = value.split(".");
    const sign = whole.startsWith("-") ? -1n : 1n;
    const absoluteWhole = whole.replace("-", "");
    return sign * (BigInt(absoluteWhole) * 100n + BigInt(fraction.padEnd(2, "0").slice(0, 2)));
}

function formatCents(value: bigint): string {
    const sign = value < 0n ? "-" : "";
    const absolute = value < 0n ? -value : value;
    return `${sign}${absolute / 100n}.${String(absolute % 100n).padStart(2, "0")}`;
}

export function createDb(db: PrismaDb): Db {
    return {
        async listTransactions({ date, limit, offset }) {
            const query = db.orm.public.Transaction
                .select(
                    "id",
                    "date",
                    "fromAccountId",
                    "toAccountId",
                    "amount",
                    "category",
                    "description",
                    "isRecurring",
                )
                .orderBy((transaction) => transaction.date.asc())
                .limit(limit)
                .offset(offset);

            const rows = date
                ? await query.where((transaction) => transaction.date.gte(asDate(date))).all()
                : await query.all();

            return rows.map((row) => ({
                id: row.id,
                date: dateString(row.date),
                from_account_id: row.fromAccountId,
                to_account_id: row.toAccountId,
                amount: row.amount,
                category: row.category,
                description: row.description,
                is_recurring: row.isRecurring,
            }));
        },

        async listAccounts(date) {
            const rows = await db.orm.public.Transaction
                .select("fromAccountId", "toAccountId", "amount")
                .where((transaction) => transaction.date.lte(asDate(date)))
                .all();
            const balances = new Map<string, bigint>();

            for (const row of rows) {
                const amount = cents(String(row.amount));
                balances.set(row.toAccountId, (balances.get(row.toAccountId) ?? 0n) + amount);
                balances.set(row.fromAccountId, (balances.get(row.fromAccountId) ?? 0n) - amount);
            }

            return [...balances.entries()]
                .sort(([left], [right]) => left.localeCompare(right))
                .map(([account_id, balance]) => ({
                    account_id,
                    balance: formatCents(balance),
                }));
        },
    };
}

export function createApp(db: Db): Hono {
    const app = new Hono();

    app.get("/api/transactions", async (c) => {
        const limit = Number(c.req.query("limit") ?? 12);
        const page = Number(c.req.query("page") ?? 1);
        const date = c.req.query("date");

        const offset = (page - 1) * limit;
        const rows = await db.listTransactions({ date, limit, offset });

        return c.json(rows);
    });

    app.get("/api/accounts", async (c) => {
        const date = c.req.query("date") ?? new Date().toISOString().slice(0, 10);
        const rows = await db.listAccounts(date);

        return c.json(rows);
    });

    return app;
}
