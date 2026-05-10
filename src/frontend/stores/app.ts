import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { useAccountsStore } from "./accounts";
import { useTransactionsStore } from "./transactions";

export const useAppStore = defineStore("app", () => {
    const selectedDate = ref<string | undefined>(undefined);

    const loading = computed(() => {
        const a = useAccountsStore();
        const t = useTransactionsStore();
        return a.loading || t.loading;
    });

    function setDate(date: string | undefined) {
        selectedDate.value = date;
    }

    return { selectedDate, loading, setDate };
});
