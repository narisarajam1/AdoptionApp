<script setup>
import { RouterLink } from "vue-router";
import { onMounted, useId } from "vue";
import { getDataById, updateSomeData } from "@/libs/api";

const props = defineProps({
  pets: Object,
  userId: String,
  message: Function,
});

const toggleFavorite = async (petId) => {
  try {
    const pet = props.pets.find((pet) => pet.id === petId);
    pet.status.isFavorite = !pet.status.isFavorite;
    const user = await getDataById("users", props.userId);
    let newFavorite = [];
    if (user.pets.favorite.includes(petId)) {
      // remove from favorite pet of user
      newFavorite = user.pets.favorite;
      const index = newFavorite.findIndex((idPet) => idPet === pet.id);
      newFavorite.splice(index, 1);
    } else {
      // add to favorite pet of user
      newFavorite = user.pets.favorite;
      newFavorite.push(petId);
    }
    updateSomeData("users", props.userId, {
      pets: {
        favorite: newFavorite,
        ...user.pets,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const checkFavorite = async () => {
  try {
    console.log(props.pets)
    const user = await getDataById("users", props.userId);
    props.pets.forEach((pet) => {
      pet.status.isFavorite = user.pets.favorite.includes(pet.id);
    });
   
  } catch (error) {
    console.log(error);
  }
};

const adoptPet = async (petId) => {
  try {
    const user = await getDataById("users", props.userId);
    const newAdoption = user.pets.adoption;
    const petToUpdate = props.pets.find((pet) => pet.id === petId);
    petToUpdate.status.isAdopted = true;
    newAdoption.push(petId);
    updateSomeData("pets", petId, {
      status: {
        isAdopted: true,
        ownedBy: petToUpdate.status.ownedBy,
      },
    });
    updateSomeData("users", props.userId, {
      pets: {
        ...user.pets,
        adoption: newAdoption,
      },
    });
  } catch (error) {
    console.error("Failed to adopt pet:", error);
  }
};
onMounted(() => checkFavorite());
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
          :to="{ name: 'PetDetail', params: { petId: pet.id, userId: userId } }"
          class="self-center w-full py-2 bg-amber-200 text-center hover:cursor-pointer transition duration-150"
        >
          <span class="hover:text-white hover:font-black">More Detail</span>
        </RouterLink>
        <button
          v-if="pet.status.ownedBy !== userId"
          @click="toggleFavorite(pet.id)"
          class="self-center w-full py-2 hover:cursor-pointer transition duration-150"
          :class="pet.status.isFavorite ? 'bg-red-300' : 'bg-green-300'"
          type="button"
        >
          <span class="hover:text-white hover:font-black">{{
            pet.status.isFavorite ? "Remove Favorite" : "Add Favorite"
          }}</span>
        </button>
      </div>
      <button
        @click="adoptPet(pet.id)"
        v-if="pet.status.ownedBy !== userId && !pet.status.isAdopted"
        class="self-center w-full py-2 rounded-b-3xl bg-[#93c5fd] hover:cursor-pointer transition duration-150"
      >
        <span class="hover:text-white hover:font-black">Adoption</span>
      </button>
      <button
        v-else
        class="self-center w-full py-2 rounded-b-3xl bg-[#c4b5fd] transition duration-150"
      >
        {{ pet.status.ownedBy === userId ? "Owned" : "Already Adopted" }}
      </button>
    </div>
  </div>
</template>

<style scoped></style>
