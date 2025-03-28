<script setup>
import Signup from "./components/Signup.vue";
import PetOwned from "./components/PetOwned.vue";
import EditInfo from "./components/EditInfo.vue";
import UserService from "./components/UserService.vue";
</script>

<template>
  <div class="system-container ">
    <Signup v-show="false" />
    <PetOwned v-show="false" />
    <EditInfo v-show="false" />
    <UserService />
  </div>

</template>

<style scoped></style>
