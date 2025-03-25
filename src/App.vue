<script setup>
import Login from "./components/Login.vue";
import Signup from "./components/Signup.vue";
import Home from "./components/Home.vue";
import PetOwned from "./components/PetOwned.vue";
import EditInfo from "./components/EditInfo.vue";
import AccountDetail from "./components/AccountDetail.vue";
</script>

<template>
  <div class="system-container">
    <Login v-show="false" />
    <Signup v-show="false" />
    <PetOwned v-show="false" />
    <AccountDetail v-show="true" />
    <Home v-show="false" />
    <EditInfo v-show="false" />
  </div>
</template>

<style scoped></style>
