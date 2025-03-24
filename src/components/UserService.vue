<script setup>
import Home from "./Home.vue";
import Login from "./Login.vue";
import { getAllData } from "@/libs/api";
import { useRouter } from "vue-router";

const getAllAccountUser = async () => {
  try {
    const users = await getAllData("users");
    return users;
  } catch (error) {
    console.log(error);
  }
};

const validateUser = async (userLogin) => {
  try {
    const users = await getAllAccountUser();
    const pass =
      users.filter(
        (user) =>
          user.username === userLogin.username &&
          user.password === userLogin.password
      ).length !== 0
        ? true
        : false;
  } catch (error) {
    console.log(error);
  }
};
</script>

<template>
  <div>
    <Login @validate-user="validateUser" />
    <!-- <Home /> -->
  </div>
</template>

<style scoped></style>
