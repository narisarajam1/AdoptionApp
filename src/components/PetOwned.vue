<script setup>
import Header from "./Header.vue";
import { useRoute } from "vue-router";
import PetList from "./PetList.vue";
const {
  params: { username },
} = useRoute();

const emit = defineEmits(["adoptPet", "toggleFavoritePet"]);

const props = defineProps({
  pets: Array,
  user: Object,
  petOwned: Array,
  petAdoption: Array,
  petFavorite: Array,
});

const handleAdoptPet = (petId) => {
  emit("adoptPet", petId);
};

const handleToggleFavoritePet = (petId) => {
  emit("toggleFavoritePet", petId);
};
</script>

<template>
  <div class="favorite-container font-mono bg-pink-100">
    <Header :username="username" />
    <main class="flex flex-col items-center py-10 gap-y-10">
      <div class="w-full">
        <h1 class="w-fit mb-6 mx-auto text-4xl font-bold text-gray-700">
          Owned Pets
        </h1>
        <PetList :pets="petOwned" :user="user" />
      </div>
      <div class="w-full">
        <h1 class="w-fit mb-6 mx-auto text-4xl font-bold text-gray-700">
          Adoption Pets
        </h1>
        <PetList :pets="petAdoption" :user="user" @adopt-pet="handleAdoptPet" />
      </div>
      <div class="w-full">
        <h1 class="w-fit mb-6 mx-auto text-4xl font-bold text-gray-700">
          Favorite Pets
        </h1>
        <PetList
          :pets="petFavorite"
          :user="user"
          @adopt-pet="handleAdoptPet"
          @toggleFavoritePet="handleToggleFavoritePet"
        />
      </div>
      <RouterLink
        :to="{ name: 'AddPet', params: { username: username } }"
        class="w-44 py-6 text-2xl text-center border rounded-2xl bg-[rgba(231,170,194,255)] transition-all hover:bg-white"
      >
        Add Pet
      </RouterLink>
    </main>
  </div>
</template>

<style scoped>
.favorite-container {
  min-height: 100vh;
}
</style>
