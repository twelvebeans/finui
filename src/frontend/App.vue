<template>
    <div class="min-h-screen bg-base-200">
        <div class="drawer lg:drawer-open">
            <input
                id="sidebar-drawer"
                type="checkbox"
                class="drawer-toggle"
                checked
            />

            <div class="drawer-content flex flex-col">
                <!-- Navbar -->
                <nav class="navbar bg-base-100 shadow px-6">
                    <div class="flex-none lg:hidden">
                        <label
                            for="sidebar-drawer"
                            class="btn btn-square btn-ghost"
                        >
                            <HamburgerMenu class="w-5 h-5" />
                        </label>
                    </div>
                    <div class="flex-1">
                        <span class="text-xl font-bold flex items-center gap-1">
                            <DollarMinimalistic class="w-6 h-6" />
                            FinUI
                        </span>
                    </div>
                    <div class="flex gap-2">
                        <RouterLink
                            to="/"
                            class="btn btn-ghost btn-sm"
                            :class="{ 'btn-active': $route.path === '/' }"
                        >
                            <Card class="w-4 h-4" />
                            Accounts
                        </RouterLink>
                        <RouterLink
                            to="/transactions"
                            class="btn btn-ghost btn-sm"
                            :class="{
                                'btn-active': $route.path === '/transactions',
                            }"
                        >
                            <BillList class="w-4 h-4" />
                            Transactions
                        </RouterLink>
                    </div>
                </nav>

                <!-- Page content -->
                <main class="p-6 max-w-6xl mx-auto w-full">
                    <div
                        v-if="showLoading"
                        class="fixed inset-0 bg-base-100/60 z-50 flex items-center justify-center"
                    >
                        <span
                            class="loading loading-spinner loading-lg text-primary"
                        ></span>
                        <span class="ml-3 text-lg font-medium">Loading…</span>
                    </div>
                    <RouterView />
                </main>
            </div>

            <!-- Sidebar -->
            <div class="drawer-side z-40">
                <label for="sidebar-drawer" class="drawer-overlay"></label>
                <aside
                    class="bg-base-100 min-h-full w-72 flex flex-col shadow-lg"
                >
                    <div class="p-4 border-b border-base-200">
                        <h2
                            class="font-semibold text-base-content/60 text-xs uppercase tracking-widest"
                        >
                            Filter by date
                        </h2>
                    </div>
                    <div class="p-4 flex flex-col gap-4">
                        <input
                            type="date"
                            class="input input-bordered w-full"
                            :value="appStore.selectedDate"
                            @change="onDateChange"
                        />
                        <div class="calendar">
                            <!-- Month navigation -->
                            <div class="flex items-center justify-between mb-3">
                                <button
                                    class="btn btn-ghost btn-xs"
                                    @click="prevMonth"
                                >
                                    ‹
                                </button>
                                <span class="font-semibold text-sm">{{
                                    monthLabel
                                }}</span>
                                <button
                                    class="btn btn-ghost btn-xs"
                                    @click="nextMonth"
                                >
                                    ›
                                </button>
                            </div>
                            <div class="grid grid-cols-7 gap-1 mb-2">
                                <span
                                    v-for="d in [
                                        'Su',
                                        'Mo',
                                        'Tu',
                                        'We',
                                        'Th',
                                        'Fr',
                                        'Sa',
                                    ]"
                                    :key="d"
                                    class="text-center text-xs font-semibold text-base-content/50 py-1"
                                >
                                    {{ d }}
                                </span>
                            </div>
                            <div class="grid grid-cols-7 gap-1">
                                <span
                                    v-for="blank in firstDayOfMonth"
                                    :key="'b' + blank"
                                ></span>
                                <button
                                    v-for="day in daysInMonth"
                                    :key="day"
                                    class="btn btn-xs w-full"
                                    :class="
                                        isSelected(day)
                                            ? 'btn-primary'
                                            : 'btn-ghost'
                                    "
                                    @click="selectDay(day)"
                                >
                                    {{ day }}
                                </button>
                            </div>
                        </div>
                        <button
                            class="btn btn-outline btn-sm"
                            @click="clearDate"
                        >
                            Clear date
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import {
    DollarMinimalistic,
    Card,
    BillList,
    HamburgerMenu,
} from "./components/icons";
import { useAppStore } from "./stores/app";
import { useAccountsStore } from "./stores/accounts";
import { useTransactionsStore } from "./stores/transactions";

const route = useRoute();
const appStore = useAppStore();
const accountsStore = useAccountsStore();
const transactionsStore = useTransactionsStore();

// --- Loading with delay to avoid flicker ---
const showLoading = ref(false);
let loadingTimer: ReturnType<typeof setTimeout> | null = null;

watch(
    () => appStore.loading,
    (val) => {
        if (val) {
            loadingTimer = setTimeout(() => {
                showLoading.value = true;
            }, 20);
        } else {
            if (loadingTimer) {
                clearTimeout(loadingTimer);
                loadingTimer = null;
            }
            showLoading.value = false;
        }
    },
);

// --- Calendar state ---
const today = new Date();
const calendarYear = ref(today.getFullYear());
const calendarMonth = ref(today.getMonth());

const monthLabel = computed(() =>
    new Date(calendarYear.value, calendarMonth.value).toLocaleDateString(
        "en-US",
        {
            month: "long",
            year: "numeric",
        },
    ),
);

const daysInMonth = computed(() =>
    new Date(calendarYear.value, calendarMonth.value + 1, 0).getDate(),
);

const firstDayOfMonth = computed(() =>
    new Date(calendarYear.value, calendarMonth.value, 1).getDay(),
);

// Sync calendar month/year when selectedDate changes externally (e.g. input field)
watch(
    () => appStore.selectedDate,
    (val) => {
        if (!val) return;
        const d = new Date(val + "T00:00:00");
        calendarYear.value = d.getFullYear();
        calendarMonth.value = d.getMonth();
    },
);

function prevMonth() {
    if (calendarMonth.value === 0) {
        calendarYear.value--;
        calendarMonth.value = 11;
    } else calendarMonth.value--;
}

function nextMonth() {
    if (calendarMonth.value === 11) {
        calendarYear.value++;
        calendarMonth.value = 0;
    } else calendarMonth.value++;
}

function pad(n: number) {
    return String(n).padStart(2, "0");
}

function selectDay(day: number) {
    const dateStr = `${calendarYear.value}-${pad(calendarMonth.value + 1)}-${pad(day)}`;
    appStore.setDate(dateStr);
    fetchForRoute(dateStr);
}

function isSelected(day: number) {
    const dateStr = `${calendarYear.value}-${pad(calendarMonth.value + 1)}-${pad(day)}`;
    return appStore.selectedDate === dateStr;
}

function onDateChange(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    if (!val) {
        clearDate();
        return;
    }
    appStore.setDate(val);
    fetchForRoute(val);
}

function clearDate() {
    appStore.setDate(undefined);
    fetchForRoute(undefined);
}

function fetchForRoute(date?: string) {
    if (route.path === "/transactions") {
        transactionsStore.fetch({ date });
    } else {
        accountsStore.fetch(date);
    }
}
</script>
