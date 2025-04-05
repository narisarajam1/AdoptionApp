<script setup>
import { RouterLink } from "vue-router";
import { onMounted } from "vue";
import { getDataById } from "@/libs/api";

const props = defineProps({
  pets: {
    type: Object,
    required: true,
  },
  userId: {
    type: String,
  },
});

const toggleFavorite = (petId) => {
  props.pets.map((pet) =>
    pet.id === petId
      ? (pet.status.isFavorite = !pet.status.isFavorite)
      : (pet.status.isFavorite = pet.status.isFavorite)
  );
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

onMounted(() => checkFavorite());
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
      <div class="btn-pet flex justify-around ">
        <RouterLink
          :to="{ name: 'petDetail', params: { petId: pet.id } }"
          class="self-center w-36 py-2 rounded-2xl bg-amber-200 text-center hover:scale-95 hover:cursor-pointer transition duration-150"
        >
          More Detail
        </RouterLink>
        <button
          @click="toggleFavorite(pet.id)"
          class="self-center w-36 py-2 rounded-2xl hover:scale-95 hover:cursor-pointer transition duration-150"
          :class="pet.status.isFavorite ? 'bg-red-300' : 'bg-green-300'"
        >
          {{ pet.status.isFavorite ? "Remove Favorite" : "Add Favorite" }}
        </button>
      </div>
      <button class="self-center w-full py-2 rounded-b-2xl bg-black text-white hover:cursor-pointer transition duration-150">
          Adoption
      </button>
    </div>
  </div>
</template>

<style scoped></style>
