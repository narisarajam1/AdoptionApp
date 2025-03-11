<script setup>
import Home from "./Home.vue";
import { ref } from "vue";
const username = ref();
const password = ref();
const statePage = ref();
const getAllUser = async () => {
  try {
    const response = await fetch("http://localhost:5000/users");
    const users = await response.json();
    return users;
  } catch (error) {
    console.log(error.message);
  }
};

const validateUser = async () => {
  const users = await getAllUser();
  const pass = users.filter(
    (user) =>
      user.username === username.value && user.password === password.value
  ).length !== 0
    ? true
    : false;  
  if (pass) {
    statePage.value = "home";
  }

};
</script>

<template>
  <div class="login-container flex w-full h-screen">
    <form
      @submit.prevent="validateUser"
      class="self-center flex flex-col justify-center items-center w-[25%] h-96 mx-auto space-y-7 border border-white rounded-md shadow-2xl bg-white/[0.1] backdrop-blur-2xl font-mono"
    >
      <h1 class="text-5xl font-extrabold hover:cursor-default">
        Login
      </h1>
      {{ username }}
      {{ password }}
      <div class="input-group flex flex-col items-center w-full space-y-6">
        <input
          v-model="username"
          type="text"
          placeholder="Username"
          class="w-72 px-3 py-1 border rounded-2xl"
        />
        <input
          v-model="password"
          type="text"
          placeholder="Password"
          class="w-72 px-3 py-1 border rounded-2xl"
        />
      </div>
      <button
        class="w-40 py-0.5 border rounded-2xl shadow-2xs bg-white text-2xl transition-colors duration-200 hover:bg-[rgba(168,201,50,255)] hover:text-white hover:cursor-pointer"
      >
        Login
      </button>
      <p>
        Don't have an account?
        <span class="font-bold hover:text-white hover:cursor-pointer"
          >Register
        </span>
      </p>
    </form>
    <Home v-show="statePage === 'home'">
      <template #default>
        <slot></slot>
      </template>
    </Home>
  </div>
</template>

<style scoped>
.login-container {
  background-image: url("../assets/imgs/bg-login.png");
  background-color: rgba(231, 170, 194, 255);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center bottom;
}
</style>
