import { createRouter, createWebHistory } from "vue-router";
import Accounts from "./pages/Accounts.vue";
import Transactions from "./pages/Transactions.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", component: Accounts },
        { path: "/transactions", component: Transactions },
    ],
});

export default router;
