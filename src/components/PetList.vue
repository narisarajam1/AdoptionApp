<script setup>
import { RouterLink } from "vue-router";
import { onMounted } from "vue";
import { getDataById, updateSomeData , updateDataById } from "@/libs/api";

const props = defineProps({
  pets: Object,
  userId: String,
  message: Function,
});

const emits = defineEmits(["getMessage"]);
const toggleFavorite = async (petId) => {
  props.pets.forEach((pet) => {
    if (pet.id === petId) pet.status.isFavorite = !pet.status.isFavorite;
  });
  try {
    const user = await getDataById("users", props.userId);
    let newFavorite = [];
    if (user.pets.favorite.includes(petId)) {
      // remove from favorite pet of user
      newFavorite = user.pets.favorite.filter((id) => {
        const pet = props.pets.find((pet) => pet.id === id);
        return pet.status.isFavorite;
      });
    } else {
      // add to favorite pet of user
      newFavorite = user.pets.favorite;
      newFavorite.push(petId);
    }
    updateSomeData("users", props.userId, {
      pets: {
        favorite: newFavorite,
        adoption: user.pets.adoption,
        owned: user.pets.owned,
      },
    });
  } catch (error) {
    console.log(error);
  }
};

const checkFavorite = async () => {
  try {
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
    const petToUpdate = props.pets.find((pet) => pet.id === petId);
    if (!petToUpdate || petToUpdate.status.isAdopted) return;
    await updateDataById("pets", petId, {
      status: {
        ...petToUpdate.status,
        isAdopted: true,
      },
    });
    petToUpdate.status.isAdopted = true;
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
          <span class="hover:text-[15px] hover:font-black">More Detail</span>
        </RouterLink>
        <button
          v-if="pet.status.ownedBy !== userId"
          @click="toggleFavorite(pet.id)"
          class="self-center w-full py-2 hover:cursor-pointer transition duration-150"
          :class="pet.status.isFavorite ? 'bg-red-300' : 'bg-green-300'"
          type="button"
        >
          <span class="hover:text-[15px] hover:font-black">{{
            pet.status.isFavorite ? "Remove Favorite" : "Add Favorite"
          }}</span>
        </button>
      </div>
      <button
      @click="adoptPet(pet.id)"
        v-if="pet.status.ownedBy !== userId"
        class="self-center w-full py-2 rounded-b-3xl bg-black text-white hover:cursor-pointer transition duration-150"
        :disabled="pet.status.isAdopted"
        >
        {{ pet.status.isAdopted ? "Already Adopted" : "Adoption" }}
      </button>
      <button
        v-else
        class="self-center w-full py-2 rounded-b-3xl bg-black text-white hover:cursor-pointer transition duration-150"
      >
        Owned
      </button>
    </div>
  </div>
</template>

<style scoped></style>
