<script setup>
import { RouterLink } from "vue-router";

const props = defineProps({
  pets: Array,
  user: Object,
});

const emits = defineEmits(["adoptPet", "toggleFavoritePet"]);
</script>

<template>
  <div class="pet-list-contaiiner flex justify-around flex-wrap gap-y-10 py-7">
    <div
      v-for="(pet, index) in pets"
      :key="index"
      class="flex flex-col w-96 border rounded-3xl shadow-xl bg-white"
    >
      <img
        :src="`/animal/${pet.species}/${pet.breed}.jpg`"
        alt="pet-img"
        class="w-full h-56 object-cover self-center border-b rounded-t-3xl"
      />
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
          <span class="text-black font-bold">Status:</span>
          <span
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
          v-if="
            (pet.status.ownedBy !== user?.id && !pet.status.isAdopted) ||
            pet.status.favoriteBy.includes(user.id)
          "
          @click="$emit('toggleFavoritePet', pet.id)"
          class="self-center w-full py-2 hover:cursor-pointer transition duration-150"
          :class="
            pet.status.favoriteBy.includes(user.id)
              ? 'bg-red-300'
              : 'bg-green-300'
          "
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
        v-else-if="pet.status.ownedBy !== user?.id && pet.status.isAdopted"
        class="self-center w-full py-2 rounded-b-3xl bg-[#93c5fd] hover:cursor-pointer transition duration-150"
      >
        <span class="hover:text-white hover:font-black">{{
          user.pets.adoption.includes(pet.id)
            ? "You have been adopted"
            : "Already Adopted"
        }}</span>
      </button>
      <button
        v-else
        class="self-center w-full py-2 rounded-b-3xl bg-[#c4b5fd] transition duration-150"
      >
        Owned
      </button>
    </div>
  </div>
</template>

<style scoped></style>
