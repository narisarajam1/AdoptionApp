<script setup>
import { RouterLink } from "vue-router";
import { updateSomeData } from "@/libs/api";

const props = defineProps({
  pets: Array,
  user: Object,
});

const emits = defineEmits(["adoptPet"]);

const toggleFavorite = async (petId) => {
  try {
    const petFavorited = props.pets.find((pet) => pet.id === petId);
    const user = props.user;
    let newFavorite = [];
    let index = 0;
    if (user.pets.favorite.includes(petFavorited.id)) {
      // remove from favorite pet of user
      newFavorite = user.pets.favorite;
      index = newFavorite.findIndex((idPet) => idPet === pet.id);
      newFavorite.splice(index, 1);
    } else {
      // add to favorite pet of user
      newFavorite = user.pets.favorite;
      newFavorite.push(petFavorited.id);
    }
    updateSomeData("users", user.id, {
      pets: {
        favorite: newFavorite,
        ...user.pets,
      },
    });
  } catch (error) {
    console.log(error);
  }
};
</script>

<template>
  <div class="pet-list-contaiiner flex justify-around flex-wrap gap-y-10 py-7">
    <div
      v-for="(pet, index) in pets"
      :key="index"
      class="flex flex-col w-96 border rounded-3xl shadow-xl bg-white"
    >
      <img src="" alt="pet-img" class="w-fit self-center border" />
      <div class="pet-content flex flex-col gap-3 m-3 text-gray-500">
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
      <div class="btn-pet flex">
        <RouterLink
          :to="{
            name: 'PetDetail',
            params: { petId: pet.id, username: user?.name },
          }"
          class="self-center w-full py-2 bg-amber-200 text-center hover:cursor-pointer transition duration-150"
        >
          <span class="hover:text-white hover:font-black">More Detail</span>
        </RouterLink>
        <button
          v-if="pet.status.ownedBy !== user?.id && !pet.status.isAdopted"
          @click="toggleFavorite(pet.id)"
          class="self-center w-full py-2 hover:cursor-pointer transition duration-150"
          :class="pet.status.isFavorite ? 'bg-red-300' : 'bg-green-300'"
          type="button"
        >
          <span class="hover:text-white hover:font-black">{{
            pet.status.favoriteBy.includes(user.id)
              ? "Remove Favorite"
              : "Add Favorite"
          }}</span>
        </button>
      </div>
      <button
        @click="$emit('adoptPet', pet.id)"
        v-if="pet.status.ownedBy !== user?.id && !pet.status.isAdopted"
        class="self-center w-full py-2 rounded-b-3xl bg-[#93c5fd] hover:cursor-pointer transition duration-150"
      >
        <span class="hover:text-white hover:font-black">Adoption</span>
      </button>
      <button
        v-else
        class="self-center w-full py-2 rounded-b-3xl bg-[#c4b5fd] transition duration-150"
      >
        {{ pet.status.ownedBy === user?.id ? "Owned" : "Already Adopted" }}
      </button>
    </div>
  </div>
</template>

<style scoped></style>
