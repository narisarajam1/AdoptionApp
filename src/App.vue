<script setup>
import Login from "./components/Login.vue";
import Home from "./components/Home.vue";

</script>

<template>
  <div class="system-container">
    <Login v-show="false" />
    <Home v-show="true"/>
  </div>
 
</template>

<style scoped></style>
