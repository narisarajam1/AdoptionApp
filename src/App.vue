<script setup>
import Signup from "./components/Signup.vue";
import Home from "./components/Home.vue";
import PetOwned from "./components/PetOwned.vue";
import EditInfo from "./components/EditInfo.vue";
import UserService from "./components/UserService.vue";
</script>

<template>
  <div class="system-container">
    <UserService />
    <Signup v-show="false" />
    <PetOwned v-show="false" />
    <Home v-show="false" />
    <EditInfo v-show="false" />
  </div>
</template>

<style scoped></style>
