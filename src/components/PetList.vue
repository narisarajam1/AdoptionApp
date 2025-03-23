<script setup>
import { getAllData } from "../libs/api.js";
import { ref } from "vue";
const pets = ref();
const getAllPet = async () => {
  pets.value = await getAllData("pets");
};
getAllPet();
</script>

<template>
  <div
    class="pet-list-contaiiner flex justify-around flex-wrap gap-y-4 my-4 border"
  >
    <div
      v-for="(pet, index) in pets"
      :key="index"
      class="flex flex-col gap-4 w-96 border shadow-xl bg-white"
    >
      <img src="" alt="pet-img" class="w-fit self-center border" />
      <div class="pet-content mx-3 text-gray-600">
        <h1><span class="text-black font-bold">Name:</span>{{ pet.name }}</h1>
        <h1><span class="text-black font-bold">Age:</span>{{ pet.age }}</h1>
        <h1><span class="text-black font-bold">Gender:</span>{{ pet.gender }}</h1>
        <h1><span class="text-black font-bold">Species:</span>{{ pet.species }}</h1>
        <h1><span class="text-black font-bold">Breed:</span>{{ pet.breed }}</h1>
      </div>
      <div class="btn-pet flex justify-around mb-4">
        <button class="self-center w-32 py-1 border rounded-2xl">
          More Detail
        </button>
        <button class="self-center w-32 py-1 border rounded-2xl">
          Add Favorite
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
