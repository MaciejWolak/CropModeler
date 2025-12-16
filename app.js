import { createApp } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";
import MainLayout from "./layouts/MainLayout.js";
import { routes } from "./config/routes.js";

// Create router
const router = createRouter({
  history: createWebHashHistory(),
  routes: routes.map((route) => ({
    ...route,
    component: route.component,
  })),
});

// Update document title on route change
router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} - My Vue App`
    : "My Vue App";
});

// Create and mount app
const app = createApp(MainLayout);
app.use(router);
app.mount("#app");
