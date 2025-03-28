<script setup>
const props = defineProps({
  pets: {
    type: Object,
    required: true,
  },
});

</script>

<template>
  <div
    class="pet-list-contaiiner flex justify-around flex-wrap gap-y-6 mt-5 pb-5"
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
        <h1>
          <span class="text-black font-bold">Gender:</span>{{ pet.gender }}
        </h1>
        <h1>
          <span class="text-black font-bold">Species:</span>{{ pet.species }}
        </h1>
        <h1><span class="text-black font-bold">Breed:</span>{{ pet.breed }}</h1>
      </div>
      <div class="btn-pet flex justify-around mb-4">
        <button
          class="self-center w-32 py-1 border rounded-2xl bg-amber-200 hover:bg-amber-400 hover:cursor-pointer transition duration-150"
        >
          More Detail
        </button>
        <button
          class="self-center w-32 py-1 border rounded-2xl bg-green-300 hover:bg-green-600 hover:cursor-pointer transition duration-150"
        >
          Add Favorite
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
