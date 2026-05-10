import { defineStore } from "pinia";
import { ref } from "vue";

export interface Transaction {
    id: string;
    date: string;
    from_account_id: string;
    to_account_id: string;
    amount: string;
    category: string;
    description: string;
    is_recurring: boolean;
}

export const useTransactionsStore = defineStore("transactions", () => {
    const transactions = ref<Transaction[]>([]);
    const loading = ref(false);

    async function fetch(
        params: { limit?: number; page?: number; date?: string } = {},
    ) {
        loading.value = true;
        const query = new URLSearchParams();
        if (params.limit) query.set("limit", String(params.limit));
        if (params.page) query.set("page", String(params.page));
        if (params.date) query.set("date", params.date);
        const res = await window.fetch(`/api/transactions?${query}`);
        transactions.value = await res.json();
        loading.value = false;
    }

    return { transactions, loading, fetch };
});
