<script setup>
import Signup from "./components/Signup.vue";
import PetOwned from "./components/PetOwned.vue";
import EditInfo from "./components/EditInfo.vue";
import UserService from "./components/UserService.vue";
import AccountDetail from "./components/AccountDetail.vue";
import Login from "./components/Login.vue";
import PetDetail from "./components/PetDetail.vue";
</script>

<template>
  <div class="system-container ">
    <Signup v-show="false" />
    <EditInfo v-show="false" />
    <PetOwned v-show="false" />
    <PetDetail v-show="false"/>
    <UserService />
  </div>

</template>

<style scoped></style>
