<script setup>
import { ref, onMounted } from "vue";
import Header from "./Header.vue";
import { deleteData, getDataById } from "../libs/api";
import { useRoute } from "vue-router";

const route = useRoute();
const id = route.params.petId;
const userId = route.params.userId;
const pet = ref({});

// Fetch all pets
const fetchPets = async () => {
  try {
    const petData = await getDataById("pets", id);
    pet.value = petData;
  } catch (error) {
    console.error("Error fetching pets:", error);
  }
};

// Edit pet data
const editPet = (id) => {
  const petToEdit = pet.value.find((pet) => pet.id === id);
  petData.value = { ...petToEdit };
};

// Delete pet
const deletePet = async (id) => {
  if (confirm("Are you sure you want to delete this pet?")) {
    try {
      await deleteData("pets", id);
      pet.value = pet.value.filter((pet) => pet.id !== id);
      if (petData.value?.id === id) petData.value = null; // Deselect pet if deleted
      alert("Pet deleted successfully!");
    } catch (error) {
      console.error("Error deleting pet:", error);
    }
  }
};

// Fetch pets when component is mounted
onMounted(() => {
  fetchPets();
});
</script>

<template>
  <div>
    <Header :user-id="userId" />
    <div class="min-h-screen bg-pink-100 flex flex-col items-center py-10">
      <div
        ref="container"
        class="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6"
      >
        <h2 class="text-xl font-bold text-center mb-4">Pet Details</h2>
        <div class="w-full max-w-3xl mt-6">
          <div class="bg-white shadow-md rounded-lg p-4 mb-4">
            <img src="" alt="" class="border" />
            <p><strong>Name:</strong> {{ pet.name }}</p>
            <p><strong>Species:</strong> {{ pet.species }}</p>
            <p><strong>Age:</strong> {{ pet.age }}</p>
            <p><strong>Gender:</strong> {{ pet.gender }}</p>
            <p><strong>Breed:</strong> {{ pet.breed }}</p>
            <p>
              <strong>Status:</strong>
              {{ pet.status?.isAdopted ? "adopted" : "available" }}
            </p>
            <p><strong>Behavior:</strong> {{ pet.behavior }}</p>
            <p><strong>Training:</strong> {{ pet.training }}</p>
            <p><strong>Health History:</strong> {{ pet.history?.health }}</p>
            <p><strong>Neutering:</strong> {{ pet.history?.neutering }}</p>
            <p>
              <strong>Vaccination Status:</strong>
              {{ pet.history?.vaccination }}
            </p>
            <p>
              <strong>Surgical History:</strong> {{ pet.history?.surgical }}
            </p>
            <p><strong>Special Care:</strong> {{ pet.history?.specialCare }}</p>

            <div class="flex gap-2 mt-2">
              <button
                @click="editPet(pet.id)"
                class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Edit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
