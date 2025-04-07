import { createRouter, createWebHistory } from "vue-router";
import Signup from "@/components/Signup.vue";
import PetOwned from "@/components/PetOwned.vue";
import Login from "@/components/Login.vue";
import Home from "@/components/Home.vue";
import PetDetail from "@/components/PetDetail.vue";
import AccountDetail from "@/components/AccountDetail.vue";
import AddEditPet from "@/components/AddEditPet.vue";

const history = createWebHistory();
const routes = [
  {
    path: "/",
    redirect: { name: "Login" },
  },
  {
    path: "/logins",
    name: "Login",
    component: Login,
  },
  {
    path: "/signups",
    name: "Signup",
    component: Signup,
  },
  {
    path: "/:username/account/edit",
    name: "EditUser",
    component: Signup,
  },
  {
    path: "/:username/homes",
    name: "Home",
    component: Home,
  },
  {
    path: "/:username/pets/owns",
    name: "PetOwned",
    component: PetOwned,
  },
  {
    path: "/:username/pets/details/:petId",
    name: "PetDetail",
    component: PetDetail,
  },
  {
    path: "/:username/pets/edits/:petId",
    name: "EditPet",
    component: AddEditPet,
    props: { isEditing: true },
  },
  {
    path: "/:username/pets/adds",
    name: "AddPet",
    component: AddEditPet,
    props: { isEditing: false },
  },
  {
    path: "/:username/accounts",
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
