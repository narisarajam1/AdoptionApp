import { createRouter, createWebHistory } from "vue-router";
import Signup from "@/components/Signup.vue";
import PetOwned from "@/components/PetOwned.vue";
import Login from "@/components/Login.vue";
import Home from "@/components/Home.vue";
import PetDetail from "@/components/PetDetail.vue";
import { getAllData } from "@/libs/api";
import AccountDetail from "@/components/AccountDetail.vue";
import AddEditPet from "@/components/AddEditPet.vue";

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
    path: "/pet/own/:userId",
    name: "PetOwned",
    component: PetOwned,
  },
  {
    path: "/pet/detail/:userId/:petId",
    name: "PetDetail",
    component: PetDetail,
  },
  {
    path: "/pet/edit/:userId/:petId",
    name: "EditPet",
    component: AddEditPet,
    props: { isEditing: true },
  },
  {
    path: "/pet/add/:userId",
    name: "AddPet",
    component: AddEditPet,
    props: { isEditing: false },
  },
  {
    path: "/account/:userId",
    name: "AccountDetail",
    component: AccountDetail,
  },
];

const router = createRouter({
  history,
  routes,
  linkActiveClass:
    "bg-[rgba(243,199,177,1)] transition-colors duration-200 text-xl font-medium text-white cursor-pointer border border-white ",
});

export default router;
