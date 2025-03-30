<script setup>
import Signup from "./components/Signup.vue";
import PetOwned from "./components/PetOwned.vue";
import EditInfo from "./components/EditInfo.vue";
import UserService from "./components/UserService.vue";
import AccountDetail from "./components/AccountDetail.vue";
import Login from "./components/Login.vue";
</script>

<template>
  <div class="system-container ">
    <Signup v-show="true" />
    <EditInfo v-show="true" />
    <PetOwned v-show="true" />
    <AccountDetail v-show="true" />
    <UserService />
  </div>

</template>

<style scoped></style>
