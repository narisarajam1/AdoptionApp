<script setup>
import { ref } from "vue";
const username = ref();
const password = ref();
const emits = defineEmits(["validateUser"]);
</script>

<template>
  <div class="login-container flex w-full h-screen">
    <form
      @submit.prevent="$emit('validateUser', { username, password })"
      class="self-center flex flex-col justify-center items-center w-[25%] h-96 mx-auto space-y-7 border border-white rounded-md shadow-2xl bg-white/[0.1] backdrop-blur-2xl font-mono"
    >
      <h1 class="text-5xl font-extrabold hover:cursor-default">Login</h1>
      <div class="input-group flex flex-col items-center w-full space-y-6">
        <input
          v-model.trim="username"
          type="text"
          placeholder="Username"
          class="w-72 px-3 py-1 border rounded-2xl"
        />
        <input
          v-model.trim="password"
          type="password"
          placeholder="Password"
          class="w-72 px-3 py-1 border rounded-2xl"
        />
      </div>
      <button
        type="submit"
        class="w-40 py-0.5 border rounded-2xl shadow-2xs bg-white text-2xl transition-colors duration-200 hover:bg-[rgba(168,201,50,255)] hover:text-white hover:cursor-pointer"
      >
        Login
      </button>

      <p>
        Don't have an account?
        <span
          @click="$router.push({ name: 'Signup' })"
          class="font-bold text-white hover:text-red-400 hover:cursor-pointer"
          >Register
        </span>
      </p>
    </form>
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
