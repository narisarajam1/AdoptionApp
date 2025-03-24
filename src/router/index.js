import { createRouter, createWebHistory } from "vue-router";
import Login from "@/components/Login.vue";
import Signup from "@/components/Signup.vue";
import Home from "@/components/Home.vue";
import PetOwned from "@/components/PetOwned.vue";
import AccountDetail from "@/components/AccountDetail.vue";
const history = createWebHistory();
const routes = [
  {
    path: "/",
    redirect: { name: "Login" },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
  },
  {
    path: "/home",
    name: "Home",
    component: Home,
  },
  {
    path: "/pet",
    name: "PetOwned",
    component: PetOwned,
  },
  {
    path: "/account",
    name: "AccountDetail",
    component: AccountDetail,
  },
];

const router = createRouter({ history, routes });
export default router;
