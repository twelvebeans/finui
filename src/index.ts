import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL!);

const app = new Hono();

app.get("/api/transactions", async (c) => {
    const limit = Number(c.req.query("limit") ?? 12);
    const page = Number(c.req.query("page") ?? 1);
    const date = c.req.query("date");

    const offset = (page - 1) * limit;

    const rows = await sql`
        SELECT *
        FROM transactions
        WHERE ${date ? sql`date::date >= ${date}::date` : sql`TRUE`}
        ORDER BY date ASC
        LIMIT ${limit}
        OFFSET ${offset}
    `;

    return c.json(rows);
});

app.get("/api/accounts", async (c) => {
    const date = c.req.query("date") ?? new Date().toISOString().slice(0, 10);

    const rows = await sql`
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

    return c.json(rows);
});

app.use("/*", serveStatic({ root: "./public" }));

app.get("/*", async (c) => {
    const file = Bun.file("public/index.html");
    return new Response(file);
});

export default {
    port: 3001,
    fetch: app.fetch,
};
