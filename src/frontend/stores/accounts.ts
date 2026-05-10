import { defineStore } from "pinia";
import { ref } from "vue";

export interface Account {
    account_id: string;
    balance: string;
}

export const useAccountsStore = defineStore("accounts", () => {
    const accounts = ref<Account[]>([]);
    const loading = ref(false);

    async function fetch(date?: string) {
        loading.value = true;
        const params = date ? `?date=${date}` : "";
        const res = await window.fetch(`/api/accounts${params}`);
        accounts.value = await res.json();
        loading.value = false;
    }

    return { accounts, loading, fetch };
});
