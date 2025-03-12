<script setup></script>

<template>
  <div class="header-container flex items-center border-b border-white bg-[rgba(231,170,194,255)] shadow-xl">
    <div class="header-icon w-16 my-2 mx-6">
      <img src="../assets/imgs/logo-pet.png" alt="logo" class="w-full object-cover" />
    </div>
    <div
      class="nav-container w-full h-full "
    >
      <div class="nav-content flex justify-center text-xl">
        <p tabindex="0" class="flex justify-center items-center w-32">Home</p>
        <p tabindex="0" class="flex justify-center items-center w-32">Favorite</p>
        <p tabindex="0" class="flex justify-center items-center w-32">Pet</p>
        <p tabindex="0" class="flex justify-center items-center w-32">Account</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-content p:hover {
  background-color: rgba(243,199,177,255);
  border-right: solid 1px  white;
  border-left: solid 1px  white;
  transition: background-color 0.2s ;
  font-size: x-large;
  font-weight: 500;
  color: white;
  cursor: pointer;
}
.nav-content p:focus {
  background-color: rgba(243,199,177,255);
  border-right: solid 1px  white;
  border-left: solid 1px  white;
  transition: background-color 0.2s ;
  font-size: x-large;
  font-weight: 500;
  color: white;
  cursor: pointer;
}

</style>
