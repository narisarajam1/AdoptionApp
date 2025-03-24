<script setup>
import Login from "./components/Login.vue";
import Signup from "./components/Signup.vue";
import Home from "./components/Home.vue";
import PetOwned from "./components/PetOwned.vue";
import EditInfo from "./components/EditInfo.vue";
</script>

<template>
  <div class="system-container">
    <Signup v-show="false" />
    <PetOwned v-show="false" />
    <Home v-show="false" />
    <EditInfo v-show="false" /> 
  </div>
  <RouterView />
</template>

<style scoped></style>
