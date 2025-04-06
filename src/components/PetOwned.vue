<script setup>
import Header from "./Header.vue";
import { ref } from "vue";
import { useRoute } from "vue-router";
import { getAllData, getDataById } from "@/libs/api";
import PetList from "./PetList.vue";
const {
  params: { userId },
} = useRoute();
const props = defineProps({
  message: Function,
});

const petOwned = ref([]);
const petAdoption = ref([]);
const petFavorite = ref([]);

const getPetOfUser = async () => {
  try {
    const currentUser = await getDataById("users", userId);
    const allPet = await getAllData("pets");
    petOwned.value = allPet.filter((pet) =>
      currentUser.pets.owned.includes(pet.id)
    );
    petAdoption.value = allPet.filter((pet) =>
      currentUser.pets.adoption.includes(pet.id)
    );
    petFavorite.value = allPet.filter((pet) =>
      currentUser.pets.favorite.includes(pet.id)
    );
  } catch (error) {
    console.log(error);
  }
};
getPetOfUser();
</script>

<template>
  <div class="favorite-container font-mono bg-pink-100">
    <Header :user-id="userId" />
    <main class="flex flex-col items-center py-10 gap-y-10">
      <div class="w-full">
        <h1 class="w-fit mb-6 mx-auto text-4xl font-bold text-gray-700">
          Owned Pets
        </h1>
        <PetList :pets="petOwned" :user-id="userId" />
      </div>
      <div class="w-full">
        <h1 class="w-fit mb-6 mx-auto text-4xl font-bold text-gray-700">
          Adoption Pets
        </h1>
        <PetList :pets="petAdoption" :user-id="userId" />
      </div>
      <div class="w-full">
        <h1 class="w-fit mb-6 mx-auto text-4xl font-bold text-gray-700">
          Favorite Pets
        </h1>
        <PetList :pets="petFavorite" :user-id="userId" :message="message" />
      </div>
      <RouterLink
        :to="{ name: 'AddPet', params: { userId: userId } }"
        class="w-44 py-6 text-2xl text-center border bg-white transition-all hover:bg-green-300 hover:scale-110 rounded-2xl"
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
