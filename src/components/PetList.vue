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
    <div class="pet-list-contaiiner flex justify-around flex-wrap gap-y-4 my-4 border ">
    <div v-for="(pet, index) in pets" :key="index" class="flex flex-col gap-6 w-96 border shadow-xl">
        <img src="" alt="pet-img" class="w-fit self-center border" />
        <div class="pet-content mx-3">
        <h1>Name:{{ pet.name }}</h1>
        <h1>Age:{{ pet.age }}</h1>
        <h1>Gender:{{ pet.gender }}</h1>
        <h1>Species:{{ pet.species }}</h1>
        <h1>Breed:{{ pet.breed }}</h1>
        </div>
    <button class="self-center w-32 py-1 mb-4  border rounded-2xl">More Detail</button>
    </div>
    </div>
</template>
 
<style scoped>
</style>