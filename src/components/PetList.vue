<script setup>
import { RouterLink } from "vue-router";
import { ref } from "vue";

const props = defineProps({
  pets: {
    type: Object,
    required: true,
  },
});

const favoritePets = ref(new Set());
const toggleFavorite = (petId) => {
  if (favoritePets.value.has(petId)) {
    favoritePets.value.delete(petId);
  } else {
    favoritePets.value.add(petId);
  }
};
const isFavorite = (petId) => favoritePets.value.has(petId);
</script>

<template>
  <div class="pet-list-contaiiner flex justify-around flex-wrap gap-y-10 py-7">
    <div
      v-for="(pet, index) in pets"
      :key="index"
      class="flex flex-col gap-4 w-96 border rounded-3xl shadow-xl bg-white"
    >
      <img src="" alt="pet-img" class="w-fit self-center border" />
      <div class="pet-content flex flex-col gap-3 mx-3 text-gray-500">
        <h1><span class="text-black font-bold">Name:</span>{{ pet.name }}</h1>
        <h1><span class="text-black font-bold">Age:</span>{{ pet.age }}</h1>
        <h1>
          <span class="text-black font-bold">Gender:</span>{{ pet.gender }}
        </h1>
        <h1>
          <span class="text-black font-bold">Species:</span>{{ pet.species }}
        </h1>
        <h1><span class="text-black font-bold">Breed:</span>{{ pet.breed }}</h1>
        <h1>
          <span class="text-black font-bold">Status:</span
          ><span
            :class="
              pet.status.isAdopted ? 'text-red-600' : 'text-green-600 font-bold'
            "
            >{{ pet.status.isAdopted ? "adopted" : "available" }}</span
          >
        </h1>
      </div>
      <div class="btn-pet flex justify-around mb-4">
        <RouterLink :to="{ name: 'petDetail', params: { petId: pet.id } }">
          <button
            class="self-center w-36 py-2 rounded-2xl bg-amber-200 hover:bg-amber-500 hover:cursor-pointer transition duration-150"
          >
            More Detail
          </button></RouterLink
        >
        <button
          @click="toggleFavorite(pet.id)"
          class="self-center w-36 py-2 rounded-2xl transition duration-150"
          :class="
            isFavorite(pet.id)
              ? 'bg-red-400 hover:bg-red-600'
              : 'bg-green-300 hover:bg-green-600'
          "
        >
          {{ isFavorite(pet.id) ? "Remove Favorite" : "Add Favorite" }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
