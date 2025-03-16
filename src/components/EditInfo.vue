<script setup>
import { ref, onMounted } from "vue";
import Header from "./Header.vue";

const pet = ref({
  id: null,
  name: "",
  category: "",
  age: "",
  gender: "",
  breed: "",
  vaccinationStatus: "",
  adoptionStatus: "",
  currentLocation: "",
});

const pets = ref([]);
const isEditing = ref(false);

onMounted(() => {
  const savedPets = localStorage.getItem("pets");
  if (savedPets) {
    pets.value = JSON.parse(savedPets);
  }
});

const savePets = () => {
  localStorage.setItem("pets", JSON.stringify(pets.value));
};

const handleSubmit = () => {
  if (isEditing.value) {
    const index = pets.value.findIndex((p) => p.id === pet.value.id);
    if (index !== -1) {
      pets.value[index] = { ...pet.value };
    }
  } else {
    pet.value.id = Date.now();
    pets.value.push({ ...pet.value });
  }
  savePets();
  resetForm();
};

const editPet = (index) => {
  pet.value = { ...pets.value[index] };
  isEditing.value = true;
};

const deletePet = (index) => {
  if (confirm("Are you sure you want to delete this pet?")) {
    pets.value.splice(index, 1);
    savePets();
    resetForm();
  }
};
const resetForm = () => {
  pet.value = {
    id: null,
    name: "",
    category: "",
    age: "",
    gender: "",
    breed: "",
    vaccinationStatus: "",
    adoptionStatus: "",
    currentLocation: "",
  };
  isEditing.value = false;
};

const handleCancel = () => {
  if (confirm("Are you sure you want to discard changes?")) {
    resetForm();
  }
};
</script>
<template>
  <div class="edit-container h-screen font-mono">
    <Header />
    <main class="mt-8">
      <div
        class="form-container max-w-4xl mx-auto p-8 bg-[rgba(231,170,194,255)] shadow-xl rounded-lg"
      >
        <h2 class="text-3xl font-bold text-center mb-8">
          {{ isEditing ? "Edit Pet Information" : "Add Pet Information" }}
        </h2>
        <form @submit.prevent="handleSubmit">
          <!-- Pet Name -->
          <div class="mb-6">
            <label for="pet-name" class="block text-lg font-medium mb-2"
              >Pet Name:</label
            >
            <input
              type="text"
              id="pet-name"
              v-model="pet.name"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:outline-none shadow-sm"
              required
            />
          </div>

          <div class="mb-6">
            <label for="pet-category" class="block text-lg font-medium mb-2"
              >Category:</label
            >
            <select
              id="pet-category"
              v-model="pet.category"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
              required
            >
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Snake">Snake</option>
              <option value="Turtle">Turtle</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Rat">Rat</option>
            </select>
          </div>

          <div class="mb-6">
            <label for="pet-age" class="block text-lg font-medium mb-2"
              >Age:</label
            >
            <input
              type="number"
              id="pet-age"
              v-model="pet.age"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
              required
            />
          </div>

          <div class="mb-6">
            <label for="pet-gender" class="block text-lg font-medium mb-2"
              >Gender:</label
            >
            <select
              id="pet-gender"
              v-model="pet.gender"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
              required
            >
              <option value="" disabled selected>&lt;Choose one&gt;</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div class="mb-6">
            <label for="pet-breed" class="block text-lg font-medium mb-2"
              >Breed:</label
            >
            <input
              type="text"
              id="pet-breed"
              v-model="pet.breed"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
            />
          </div>

          <div class="mb-6">
            <label for="pet-vaccination" class="block text-lg font-medium mb-2"
              >Vaccination Status:</label
            >
            <select
              id="pet-vaccination"
              v-model="pet.vaccinationStatus"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
              required
            >
              <option value="" disabled selected>&lt;Choose one&gt;</option>
              <option value="Vaccinated">Vaccinated</option>
              <option value="Not Vaccinated">Not Vaccinated</option>
            </select>
          </div>

          <div class="mb-6">
            <label
              for="pet-adoption-status"
              class="block text-lg font-medium mb-2"
              >Adoption Status:</label
            >
            <select
              id="pet-adoption-status"
              v-model="pet.adoptionStatus"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
              required
            >
              <option value="" disabled selected>&lt;Choose one&gt;</option>
              <option value="Looking for Adoption">Looking for Adoption</option>
              <option value="Already Adopted">Already Adopted</option>
            </select>
          </div>

          <div class="mb-6">
            <label for="pet-location" class="block text-lg font-medium mb-2"
              >Current Location:</label
            >
            <input
              type="text"
              id="pet-location"
              v-model="pet.currentLocation"
              class="w-full px-4 py-2 rounded-lg bg-white focus:bg-[rgba(243,199,177,255)] focus:text-white focus:outline-none shadow-sm"
              required
            />
          </div>

          <div class="flex justify-between">
            <button
              type="submit"
              class="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 focus:outline-none shadow-sm"
            >
              {{ isEditing ? "Update" : "Add Pet" }}
            </button>
            <button
              type="button"
              @click="handleCancel"
              class="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none shadow-sm"
            >
              Cancel
            </button>
          </div>
        </form>

        <div class="mt-8 p-6 bg-white rounded-lg shadow-sm">
          <h3 class="text-xl font-bold mb-4">List of Pets</h3>
          <ul>
            <li
              v-for="(pet, index) in pets"
              :key="index"
              class="mb-4 p-4 border rounded-lg"
            >
              <p><strong>Name:</strong> {{ pet.name }}</p>
              <p><strong>Category:</strong> {{ pet.category }}</p>
              <p><strong>Age:</strong> {{ pet.age }}</p>
              <p><strong>Gender:</strong> {{ pet.gender }}</p>
              <p><strong>Breed:</strong> {{ pet.breed }}</p>
              <p>
                <strong>Vaccination Status:</strong> {{ pet.vaccinationStatus }}
              </p>
              <p><strong>Adoption Status:</strong> {{ pet.adoptionStatus }}</p>
              <p><strong>Location:</strong> {{ pet.currentLocation }}</p>
              <div class="mt-2">
                <button
                  @click="editPet(index)"
                  class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none shadow-sm mr-2"
                >
                  Edit
                </button>
                <button
                  @click="deletePet(index)"
                  class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none shadow-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </main>
  </div>
</template>
<style scoped></style>
