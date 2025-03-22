<script setup>
import Login from "./components/Login.vue";
import Signup from "./components/Signup.vue";
import Home from "./components/Home.vue";
import Favorite from "./components/Favorite.vue";
import EditInfo from "./components/EditInfo.vue";
</script>

<template>
  <div class="system-container">
    <Login v-show="false" />
    <Signup v-show="false" />
    <Favorite v-show="false" />
    <Home v-show="false" />
    <EditInfo v-show="true" />
  </div>
</template>

<style scoped></style>
