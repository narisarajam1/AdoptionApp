<script setup>
const goToFavorite = () => {
  window.location.href = "/favorite";
};
</script>

<template>
  <div class="header-container flex bg-[rgba(231,170,194,255)] shadow-2xl">
    <div class="header-icon w-16 my-2 mx-6">
      <img src="../assets/imgs/logo-pet.png" alt="logo" class="w-full object-cover" />
    </div>
    <div
      class="nav-container flex-1"
    >
      <div class="nav-content h-full flex justify-center text-xl">
        <p tabindex="0" class="flex justify-center items-center w-32 hover:inset-shadow-sm focus:inset-shadow-sm">Home</p>
        <p @click="goToFavorite" class="nav-item flex justify-center items-center w-32 hover:inset-shadow-sm focus:inset-shadow-sm">Favorite</p>
        <p tabindex="0" class="flex justify-center items-center w-32 hover:inset-shadow-sm focus:inset-shadow-sm">Pet</p>
        <p tabindex="0" class="flex justify-center items-center w-32 hover:inset-shadow-sm focus:inset-shadow-sm">Account</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-content p:hover {
  background-color: rgba(243,199,177,255);  
  transition: background-color 0.2s ;
  font-size: x-large;
  font-weight: 500;
  color: white;
  cursor: pointer;
}
.nav-content p:focus {
  background-color: rgba(243,199,177,255);
  /* border-right: solid 1px  white;
  border-left: solid 1px  white; */
  transition: background-color 0.2s ;
  font-size: x-large;
  font-weight: 500;
  color: white;
  cursor: pointer;
}

</style>
