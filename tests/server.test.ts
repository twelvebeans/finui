import { describe, expect, it, vi } from "vitest";
import { createApp } from "../src/server";
import type { Db } from "../src/server";

function makeDb(rows: unknown[] = []): Db {
    return {
        listTransactions: vi.fn().mockResolvedValue(rows),
        listAccounts: vi.fn().mockResolvedValue(rows),
    };
}

describe("api", () => {
    it("returns transactions with defaults", async () => {
        const rows = [{ id: "tx_1" }];
        const db = makeDb(rows);
        const app = createApp(db);

        const res = await app.request("/api/transactions");

        expect(res.status).toBe(200);
        expect(await res.json()).toEqual(rows);
        expect(db.listTransactions).toHaveBeenCalledWith({
            date: undefined,
            limit: 12,
            offset: 0,
        });
    });

    it("returns paged transactions from a date", async () => {
        const db = makeDb();
        const app = createApp(db);

        await app.request("/api/transactions?date=2023-01-02&limit=5&page=3");

        expect(db.listTransactions).toHaveBeenCalledWith({
            date: "2023-01-02",
            limit: 5,
            offset: 10,
        });
    });

    it("returns accounts for a date", async () => {
        const rows = [{ account_id: "acc_checking", balance: "100.00" }];
        const db = makeDb(rows);
        const app = createApp(db);

        const res = await app.request("/api/accounts?date=2023-01-02");

        expect(res.status).toBe(200);
        expect(await res.json()).toEqual(rows);
        expect(db.listAccounts).toHaveBeenCalledWith("2023-01-02");
    });
});
