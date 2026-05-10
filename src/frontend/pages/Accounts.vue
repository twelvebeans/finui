<template>
    <div>
        <h1 class="text-2xl font-bold mb-6">Accounts</h1>
        <div class="card bg-base-100 shadow">
            <div class="card-body p-0">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Account</th>
                            <th class="text-right">Balance</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="account in store.accounts"
                            :key="account.account_id"
                            class="hover"
                        >
                            <td class="font-mono">{{ account.account_id }}</td>
                            <td
                                class="text-right font-mono"
                                :class="
                                    Number(account.balance) < 0
                                        ? 'text-error'
                                        : 'text-success'
                                "
                            >
                                {{ formatAmount(account.balance) }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useAccountsStore } from "../stores/accounts";
import { useAppStore } from "../stores/app";
import { formatAmount } from "../utils/format";

const store = useAccountsStore();
const appStore = useAppStore();
onMounted(() => store.fetch(appStore.selectedDate));
</script>
