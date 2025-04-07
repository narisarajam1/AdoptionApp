<script setup>
const props = defineProps({
  username: {
    type: String,
  },
});
</script>

<template>
  <div class="header-container flex bg-[rgba(231,170,194,255)] shadow-2xl">
    <div class="header-icon w-16 my-2 mx-6">
      <img
        src="../assets/imgs/logo-pet.png"
        alt="logo"
        class="w-full object-cover"
      />
    </div>
    <div class="nav-container flex-1">
      <div class="nav-content h-full flex justify-center text-xl">
        <RouterLink
          :to="{ name: 'Home', params: { username: username } }"
          class="link-hover flex justify-center items-center w-32"
          >Home</RouterLink
        >

        <RouterLink
          :to="{ name: 'PetOwned', params: { username: username } }"
          class="link-hover flex justify-center items-center w-32"
          >Pet</RouterLink
        >
        <RouterLink
          :to="{ name: 'AccountDetail', params: { username: username } }"
          class="link-hover flex justify-center items-center w-32"
          >Account</RouterLink
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.link-hover:hover {
  background-color: rgba(243, 199, 177, 255);
  transition: background-color 0.2s;
  font-size: x-large;
  font-weight: 500;
  color: white;
  cursor: pointer;
}
</style>
