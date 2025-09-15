import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import CreateSiswa from "../views/CreateSiswa.vue";
import EditSiswa from "../views/EditSiswa.vue"; // Add this import

const routes = [
  { path: "/", name: "Home", component: HomeView },
  { path: "/create", name: "CreateSiswa", component: CreateSiswa },
  { path: "/edit/:id", name: "EditSiswa", component: EditSiswa }, // Add this route
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;