<script setup>
import Header from "./Header.vue";
import { ref } from "vue";

const favoritePets = ref([
  { id: 1, name: "Luna", species: "Cat", image: "../assets/imgs/cat1.jpg" },
  { id: 2, name: "Max", species: "Dog", image: "../assets/imgs/dog1.jpg" },
  { id: 3, name: "Milo", species: "Rabbit", image: "../assets/imgs/rabbit1.jpg" },
]);
</script>

<template>
  <div class="favorite-container font-mono">
    <Header />
    <main class="flex flex-col items-center py-10">
      <h1 class="text-4xl font-bold text-gray-700 mb-6">Favorite Pets</h1>
      <div class="grid grid-cols-3 gap-6">
        <div
          v-for="pet in favoritePets"
          :key="pet.id"
          class="pet-card w-64 p-4 shadow-xl rounded-2xl bg-white hover:scale-105 transition-transform"
        >
          <img :src="pet.image" alt="pet-image" class="w-full h-40 object-cover rounded-xl" />
          <h2 class="text-2xl font-bold mt-3 text-center">{{ pet.name }}</h2>
          <p class="text-gray-500 text-center">{{ pet.species }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.favorite-container {
  min-height: 100vh;
  background-color: rgba(231, 170, 194, 255);
}
</style>
