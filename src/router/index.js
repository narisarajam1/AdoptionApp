import { createRouter, createWebHistory } from "vue-router";
import Signup from "@/components/Signup.vue";
import PetOwned from "@/components/PetOwned.vue";
import UserService from "@/components/UserService.vue";
import Login from "@/components/Login.vue";
import Home from "@/components/Home.vue";
import PetDetail from "@/components/PetDetail.vue";
import { getAllData } from "@/libs/api";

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
    path: "/home/:userId",
    name: "Home",
    component: Home,
    props: { pets: await getAllData("pets") },
  },
  {
    path: "/pet/:userId",
    name: "PetOwned",
    component: PetOwned,
  },
  {
    path:"/pet/:petId",
    name:'petDetail',
    component: PetDetail
  },
  {
    path: "/account/:userId",
    name: "AccountDetail",
    component: UserService,
  },
];

const router = createRouter({
  history,
  routes,
  linkActiveClass:
    "bg-[rgba(243,199,177,1)] transition-colors duration-200 text-xl font-medium text-white cursor-pointer",
});

export default router;
