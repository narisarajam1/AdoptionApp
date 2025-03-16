<script setup>
import Login from "./components/Login.vue";
import Signup from "./components/Signup.vue"
import Home from "./components/Home.vue";
import Favorite from "./components/Favorite.vue";
</script>

<template>
  <div class="system-container">
    <Login v-show="false" />
    <Signup v-show="false"/>
    <Home v-show="true"/>
   <Favorite v-show="false"/> 
  </div>
 
</template>

<style scoped></style>
