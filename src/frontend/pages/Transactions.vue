<template>
    <div>
        <h1 class="text-2xl font-bold mb-6">Transactions</h1>
        <div class="card bg-base-100 shadow">
            <div class="card-body p-0">
                <table class="table table-zebra">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>From</th>
                            <th>To</th>
                            <th class="text-right">Amount</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th class="text-center">Recurring</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="tx in store.transactions"
                            :key="tx.id"
                            class="hover"
                        >
                            <td class="whitespace-nowrap">
                                {{ formatDate(tx.date) }}
                            </td>
                            <td class="font-mono text-sm">
                                {{ tx.from_account_id }}
                            </td>
                            <td class="font-mono text-sm">
                                {{ tx.to_account_id }}
                            </td>
                            <td
                                class="text-right font-mono"
                                :class="
                                    Number(tx.amount) < 0 ? 'text-error' : ''
                                "
                            >
                                {{ formatAmount(tx.amount) }}
                            </td>
                            <td>
                                <span class="badge badge-ghost badge-sm">{{
                                    tx.category
                                }}</span>
                            </td>
                            <td class="text-sm text-base-content/70">
                                {{ tx.description }}
                            </td>
                            <td class="text-center">
                                <span
                                    v-if="tx.is_recurring"
                                    class="badge badge-primary badge-sm"
                                    >Yes</span
                                >
                                <span v-else class="badge badge-ghost badge-sm"
                                    >No</span
                                >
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
import { useTransactionsStore } from "../stores/transactions";
import { useAppStore } from "../stores/app";
import { formatDate, formatAmount } from "../utils/format";

const store = useTransactionsStore();
const appStore = useAppStore();
onMounted(() => store.fetch({ date: appStore.selectedDate }));
</script>
