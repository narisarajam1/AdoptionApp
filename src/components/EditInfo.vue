<script setup>
import { ref, onMounted } from "vue";
import Header from "./Header.vue";
import {
  updateSomeData,
  updateAllData,
  getDataById,
  deleteData,
  getAllData,
  createData,
} from "../libs/api";

// Pet data reference
const pets = ref([]);
const ageInput = ref("");
const isEditing = ref(false);
const currentPetId = ref(null);
const formContainer = ref(null); // Ref for the form container

// Dropdown Lists
const speciesList = ["dog", "cat", "snake", "turtle", "rabbit", "rat"];
const genderList = ["male", "female"];
const vaccinationList = ["up to date", "not required"];
const statusList = ["available", "not available"];

// New pet form data reference
const newPet = ref({
  name: "",
  species: "",
  breed: "",
  age: "",
  gender: "",
  behavior: "",
  training: "",
  status: "",
  history: {
    health: "",
    neutering: "",
    vaccination: "",
    surgical: "",
    specialCare: "",
  },
});

// Reset form
const resetForm = () => {
  newPet.value = {
    name: "",
    species: "",
    breed: "",
    age: "",
    gender: "",
    behavior: "",
    training: "",
    status: "",
    history: {
      health: "",
      neutering: "",
      vaccination: "",
      surgical: "",
      specialCare: "",
    },
  };
  ageInput.value = ""; // Reset age input
  isEditing.value = false;
  currentPetId.value = null;
};

// Fetch all pets
const fetchPets = async () => {
  try {
    const data = await getAllData("pets");
    pets.value = data;
  } catch (error) {
    console.error("Error fetching pets:", error);
  }
};

// Edit pet data
const editPet = (id) => {
  const petToEdit = pets.value.find((pet) => pet.id === id);
  newPet.value = { ...petToEdit };
  ageInput.value = petToEdit.age ? parseInt(petToEdit.age) : "";
  isEditing.value = true;
  currentPetId.value = id;

  // Scroll to the form container
  if (formContainer.value) {
    formContainer.value.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

// Add or update pet
const addPet = async () => {
  try {
    // Change input from user age: number -> string
    newPet.value.age = ageInput.value
      ? `${parseInt(ageInput.value)} years`
      : "";

    if (isEditing.value) {
      // Update existing pet
      const updatedPet = await updateSomeData("pets", currentPetId.value, newPet.value);
      console.log("Pet updated:", updatedPet);
      alert("Pet has been updated successfully!");
    } else {
      // Create new pet
      const createdPet = await createData("pets", newPet.value);
      console.log("Pet added:", createdPet);
      alert("Pet has been added successfully!");
    }

    // Reset form
    resetForm();
    fetchPets(); 
  } catch (error) {
    console.error("Error saving pet:", error);
  }
};

// Delete pet
const deletePet = async (id) => {
  if (confirm("Are you sure you want to delete this pet?")) {
    try {
      await deleteData("pets", id);
      pets.value = pets.value.filter((pet) => pet.id !== id);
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
    <Header />
    <div class="min-h-screen bg-pink-100 flex flex-col items-center py-10">
      <div
        ref="formContainer"
        class="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6"
      >
        <h2 class="text-xl font-bold text-center mb-4">
          {{ isEditing ? "Edit Pet Information" : "Add Pet Information" }}
        </h2>
        <form @submit.prevent="addPet" class="space-y-4">
          <!-- Form fields here -->
          <div>
            <label class="block font-medium">Pet Name:</label>
            <input
              v-model="newPet.name"
              required
              class="w-full border rounded p-2"
            />
          </div>
          <!-- Species -->
          <div class="mb-6">
            <label for="pet-species" class="block text-lg font-medium mb-2"
              >Species:</label
            >
            <select
              id="pet-species"
              v-model="newPet.species"
              class="w-full border rounded p-2"
              required
              name="species"
              placeholder="Choose one"
            >
              <option value="" disabled selected>Choose one</option>
              <option
                v-for="species in speciesList"
                :key="species"
                :value="species"
              >
                {{ species }}
              </option>
            </select>
          </div>
          <!-- Breed -->
          <div>
            <label class="block font-medium">Breed:</label>
            <input
              v-model="newPet.breed"
              required
              class="w-full border rounded p-2"
              placeholder="e.g.,Siamese"
            />
          </div>
          <!-- Gender -->
          <div>
            <label class="block font-medium">Gender:</label>
            <select v-model="newPet.gender" class="w-full border rounded p-2">
              <option value="" disabled selected>Choose one</option>
              <option
                v-for="gender in genderList"
                :key="gender"
                :value="gender"
              >
                {{ gender }}
              </option>
            </select>
          </div>
          <!-- Behavior -->
          <div>
            <label class="block font-medium">Behavior:</label>
            <textarea
              v-model="newPet.behavior"
              placeholder="e.g., loyal, calm"
              class="w-full border rounded p-2"
              rows="4"
              cols="50"
            />
          </div>
          <!-- Age -->
          <div>
            <label class="block font-medium">Age:</label>
            <input
              type="number"
              v-model="ageInput"
              required
              class="w-full border rounded p-2"
              placeholder="e.g., 2"
            />
          </div>
          <!-- Training -->
          <div>
            <label class="block font-medium">Training:</label>
            <input
              v-model="newPet.training"
              placeholder="e.g., basic commands"
              class="w-full border rounded p-2"
            />
          </div>
          <!-- Status -->
          <div>
            <label class="block font-medium">Status:</label>
            <select v-model="newPet.status" class="w-full border rounded p-2">
              <option value="" disabled selected>Choose one</option>
              <option
                v-for="status in statusList"
                :key="status"
                :value="status"
              >
                {{ status }}
              </option>
            </select>
          </div>
          <!-- Health History -->
          <div>
            <label class="block font-medium">Health History:</label>
            <input
              v-model="newPet.history.health"
              placeholder="e.g., minor skin allergy"
              class="w-full border rounded p-2"
            />
          </div>
          <!-- Neutering -->
          <div>
            <label class="block font-medium">Neutering:</label>
            <input
              v-model="newPet.history.neutering"
              placeholder="e.g., no"
              class="w-full border rounded p-2"
            />
          </div>
          <!-- Vaccination -->
          <div>
            <label class="block font-medium">Vaccination Status:</label>
            <select
              v-model="newPet.history.vaccination"
              class="w-full border rounded p-2"
            >
              <option value="" disabled selected>Choose one</option>
              <option
                v-for="vaccite in vaccinationList"
                :key="vaccite"
                :value="vaccite"
              >
                {{ vaccite }}
              </option>
            </select>
          </div>
          <!-- Surgical -->
          <div>
            <label class="block font-medium">Surgical History:</label>
            <textarea
              v-model="newPet.history.surgical"
              placeholder="e.g., loyal, calm"
              class="w-full border rounded p-2"
              rows="4"
              cols="50"
            />
          </div>
          <!-- Special Care -->
          <div>
            <label class="block font-medium">Special Care:</label>
            <textarea
              v-model="newPet.history.specialCare"
              placeholder="e.g., skin treatment"
              class="w-full border rounded p-2"
              rows="4"
              cols="50"
            />
          </div>
          <!-- Buttons -->
          <div class="flex justify-between">
            <button
              type="submit"
              class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              {{ isEditing ? "Update Pet" : "Add Pet" }}
            </button>
            <button
              type="button"
              @click="resetForm"
              class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
    <!-- List of Pets -->
    <div class="w-full max-w-3xl mt-6">
      <h2 class="text-xl font-bold text-center mb-4">List of Pets</h2>
      <div
        v-for="(p, index) in pets"
        :key="index"
        class="bg-white shadow-md rounded-lg p-4 mb-4"
      >
        <p><strong>Name:</strong> {{ p.name }}</p>
        <p><strong>Species:</strong> {{ p.species }}</p>
        <p><strong>Age:</strong> {{ p.age }}</p>
        <p><strong>Gender:</strong> {{ p.gender }}</p>
        <p><strong>Breed:</strong> {{ p.breed }}</p>
        <p><strong>Status:</strong> {{ p.status }}</p>
        <p><strong>Behavior:</strong> {{ p.behavior }}</p>
        <div class="flex gap-2 mt-2">
          <button
            @click="editPet(p.id)"
            class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Edit
          </button>
          <button
            @click="deletePet(p.id)"
            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
textarea {
  overflow-y: hidden;
  resize: none;
}
</style>
