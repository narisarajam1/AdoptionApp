<script setup>
import Header from "./Header.vue";
import PetList from "./PetList.vue";
const species = ["All", "Cat", "Dog", "Snake", "Rabbit", "Bird", "Rat"];
</script>

<template>
  <div class="home-container h-[10000px] bg-pink-100 font-mono ">
    <header>
      <Header />
    </header>
    <main>
      <video autoplay loop class="video w-full h-[700px] shadow-xl">
        <source src="../assets/videos/pet.mp4" type="video/mp4" />
      </video>
      <div class="content-container">
        <div
          class="search-bar flex justify-center items-center w-full h-20 border-b bg-[rgba(231,170,194,255)]"
        >
          <input
            type="text"
            class="w-xl py-1 px-4 rounded-2xl bg-white focus:bg-[rgba(243,199,177,255)]"
            placeholder="Search for breed "
          />
        </div>
        <div
          class="species flex justify-center items-center gap-x-6 h-20 shadow-xl bg-[rgba(231,170,194,255)]"
        >
          <div
            v-for="(specie, index) in species"
            :key="index"
            class="w-24 flex justify-center gap-x-2 opacity-40 hover:opacity-100 hover:scale-110 hover:cursor-pointer"
          >
            <img src="../assets/imgs/icon-pet.png" alt="icon-pet" class="w-6 object-cover"/>
            <p class="">{{ specie }}</p>
          </div>
        </div>
        <PetList />
      </div>
    </main>
  </div>
</template>

<style scoped>
.video {
  object-fit: cover;
}
</style>
