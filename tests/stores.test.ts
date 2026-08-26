import { beforeEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { useAccountsStore } from "../src/frontend/stores/accounts";
import { useTransactionsStore } from "../src/frontend/stores/transactions";

function mockFetch(data: unknown) {
    const fetch = vi.fn().mockResolvedValue({
        json: vi.fn().mockResolvedValue(data),
    });

    vi.stubGlobal("window", { fetch });

    return fetch;
}

describe("stores", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
        vi.unstubAllGlobals();
    });

    it("fetches accounts with an optional date", async () => {
        const rows = [{ account_id: "acc_checking", balance: "100.00" }];
        const fetch = mockFetch(rows);
        const store = useAccountsStore();

        await store.fetch("2023-01-02");

        expect(fetch).toHaveBeenCalledWith("/api/accounts?date=2023-01-02");
        expect(store.accounts).toEqual(rows);
        expect(store.loading).toBe(false);
    });

    it("fetches transactions with query params", async () => {
        const rows = [
            {
                id: "tx_1",
                date: "2023-01-02",
                from_account_id: "acc_checking",
                to_account_id: "acc_savings",
                amount: "25.00",
                category: "transfer",
                description: "Move money",
                is_recurring: false,
            },
        ];
        const fetch = mockFetch(rows);
        const store = useTransactionsStore();

        await store.fetch({ date: "2023-01-02", limit: 5, page: 2 });

        expect(fetch).toHaveBeenCalledWith(
            "/api/transactions?limit=5&page=2&date=2023-01-02",
        );
        expect(store.transactions).toEqual(rows);
        expect(store.loading).toBe(false);
    });
});
