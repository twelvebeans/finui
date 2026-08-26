import { Hono } from "hono";
import type postgres from "postgres";

export interface Db {
    listTransactions(params: {
        date?: string;
        limit: number;
        offset: number;
    }): Promise<unknown[]>;
    listAccounts(date: string): Promise<unknown[]>;
}

export function createDb(sql: postgres.Sql): Db {
    return {
        async listTransactions({ date, limit, offset }) {
            return await sql`
                SELECT *
                FROM transactions
                WHERE ${date ? sql`date::date >= ${date}::date` : sql`TRUE`}
                ORDER BY date ASC
                LIMIT ${limit}
                OFFSET ${offset}
            `;
        },

        async listAccounts(date) {
            return await sql`
                SELECT
                    account_id,
                    SUM(credits) - SUM(debits) AS balance
                FROM (
                    SELECT to_account_id   AS account_id, amount AS credits, 0 AS debits
                    FROM transactions WHERE date::date <= ${date}::date
                    UNION ALL
                    SELECT from_account_id AS account_id, 0 AS credits, amount AS debits
                    FROM transactions WHERE date::date <= ${date}::date
                ) ledger
                GROUP BY account_id
                ORDER BY account_id ASC
            `;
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
