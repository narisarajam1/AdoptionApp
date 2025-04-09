<script setup>
import Header from "./Header.vue";
import PetList from "./PetList.vue";
import { ref, watch,toRef } from "vue";
import { useRoute } from "vue-router";
const {
  params: { username },
} = useRoute();

const props = defineProps({
  pets: Array,
  user: Object,
});

const species = ["All", "Cat", "Dog", "Snake", "Rabbit", "Bird", "Rat"];
const searchContent = ref();
const searchPets = ref(props.pets);
const currentPets = ref(props.pets);
const pets = toRef(props, "pets");
const selectSpecies = ref("all");

const search = () => {
  if (searchContent.value === undefined) {
    currentPets.value = props.pets;
    searchPets.value = props.pets;
  } else {
    searchPets.value = props.pets.filter(
      (pet) =>
        pet.name.toLowerCase().includes(searchContent.value.toLowerCase()) ||
        pet.age.toLowerCase().includes(searchContent.value.toLowerCase()) ||
        pet.gender.toLowerCase().includes(searchContent.value.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchContent.value.toLowerCase()) ||
        pet.species.toLowerCase().includes(searchContent.value.toLowerCase())
    );
    currentPets.value = searchPets.value;
  }
};

const filterSpecies = () => {
  if (selectSpecies.value === "all") {
    currentPets.value = searchPets.value;
  } else {
    currentPets.value = searchPets.value.filter(
      (pet) => pet.species === selectSpecies.value
    );
  }
};

const emit = defineEmits(["adoptPet", "toggleFavoritePet"]);
const handleAdoptPet = (petId) => {
  emit("adoptPet", petId);
};

const handleToggleFavoritePet = (petId) => {
  emit("toggleFavoritePet", petId);
};

watch(
  pets,
  (newPet) => {
    currentPets.value = [...newPet];
    searchPets.value = [...newPet];
  },
  { immediate: true }
);
</script>

<template>
  <div class="home-container font-mono bg-pink-100">
    <header>
      <Header :username="username" />
    </header>
    <main>
      <video autoplay loop class="video w-full h-[700px] shadow-xl">
        <source src="../assets/videos/pet.mp4" type="video/mp4" />
      </video>
      <div class="content-container">
        <div
          class="search-bar flex justify-center items-center w-full h-20 border-b bg-[rgba(231,170,194,255)]"
        >
          <div
            class="flex w-xl rounded-2xl bg-white focus:bg-[rgba(243,199,177,255)]"
          >
            <input
              @change="search"
              type="text"
              placeholder="Search for someting"
              class="flex-1 px-4 focus:outline-0"
              v-model="searchContent"
            />
            <button
              @click="search"
              class="py-1 px-4 rounded-r-2xl bg-red-400 hover:bg-red-500 hover:cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>
        <div
          class="species flex justify-center items-center gap-x-6 h-20 shadow-xl bg-[rgba(231,170,194,255)]"
        >
          <div
            @click="(selectSpecies = specie.toLowerCase()), filterSpecies()"
            v-for="(specie, index) in species"
            :key="index"
            class="w-24 flex justify-center gap-x-2 hover:opacity-100 hover:scale-110 hover:cursor-pointer"
            :class="
              selectSpecies === specie.toLowerCase()
                ? 'opacity-100'
                : 'opacity-35'
            "
          >
            <img
              src="../assets/imgs/icon-pet.png"
              alt="icon-pet"
              class="w-6 object-cover"
            />
            <p>{{ specie }}</p>
          </div>
        </div>
        <PetList
          :pets="currentPets"
          :user="user"
          @adopt-pet="handleAdoptPet"
          @toggleFavoritePet="handleToggleFavoritePet"
        />
      </div>
    </main>
  </div>
</template>

<style scoped>
.video {
  object-fit: cover;
}
</style>
