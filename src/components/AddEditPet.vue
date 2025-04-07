<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import Header from "./Header.vue";
import { updateSomeData, createData, getDataById } from "../libs/api";

const props = defineProps({
  isEditing: Boolean,
  user: Object,
  pets: Array,
});

const {
  params: { petId, username },
} = useRoute();
const router = useRouter();

const ageInput = ref();
const ageUnit = ref();
const speciesList = ["dog", "cat", "snake", "bird", "rabbit", "rat"];
const genderList = ["male", "female"];
const vaccinationList = ["up to date", "not required"];
const ageChoice = ["days", "months", "years"];

const pet = ref({
  name: "",
  species: "",
  breed: "",
  age: "",
  gender: "",
  behavior: "",
  training: "",
  history: {
    health: "",
    neutering: "",
    vaccination: "",
    surgical: "",
    specialCare: "",
  },
});

const resetForm = () => {
  pet.value = {
    name: "",
    species: "",
    breed: "",
    age: "",
    gender: "",
    behavior: "",
    training: "",
    history: {
      health: "",
      neutering: "",
      vaccination: "",
      surgical: "",
      specialCare: "",
    },
  };
  ageInput.value = undefined;
  ageUnit.value = undefined;
};

const isEditingPet = async () => {
  resetForm();
  if (props.isEditing) {
    try {
      pet.value = await getDataById("pets", petId);
      ageInput.value = parseInt(pet.value.age.split(" ")[0]);
      ageUnit.value = pet.value.age.split(" ")[1];
    } catch (error) {
      console.error("Error fetching pets:", error);
    }
  }
};

const addEditPet = async () => {
  try {
    const user = props.user;
    pet.value.age = `${ageInput.value} ${ageUnit.value}`;
    if (props.isEditing) {
      updateSomeData("pets", petId, pet.value);
      alert("Pet has been updated successfully!");
      router.push({
        name: "PetDetail",
        params: { username: username, petId: petId },
      });
    } else {
      const newArray = user.pets.owned;
      pet.value.status = { isAdopted: false, ownedBy: user.id };
      const newPet = await createData("pets", pet.value);
      newArray.push(newPet.id);
      updateSomeData("users", user.id, {
        pets: { ...user.pets, owned: newArray },
      });
      alert("Pet has been added successfully!");
      router.push({
        name: "PetOwned",
        params: { username: username },
      });
    }
  } catch (error) {
    console.error("Error saving pet:", error);
  }
};

onMounted(() => isEditingPet());
</script>

<template>
  <div>
    <Header :username="username" />
    <div class="min-h-screen bg-pink-100 flex flex-col items-center py-10">
      <div
        ref="formContainer"
        class="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6"
      >
        <h2 class="text-xl font-bold text-center mb-4">
          {{ isEditing ? "Edit Pet Information" : "Add Pet Information" }}
        </h2>
        <form @submit.prevent="addEditPet" class="space-y-4">
          <div>
            <label class="block font-medium">Pet Name:</label>
            <input
              v-model="pet.name"
              required
              class="w-full border rounded p-2"
            />
          </div>

          <div class="mb-6">
            <label for="pet-species" class="block text-lg font-medium mb-2"
              >Species:</label
            >
            <select
              id="pet-species"
              v-model="pet.species"
              class="w-full border rounded p-2"
              required
              name="species"
              placeholder="Choose one"
            >
              <option disabled selected>Choose one</option>
              <option
                v-for="species in speciesList"
                :key="species"
                :value="species"
              >
                {{ species }}
              </option>
            </select>
          </div>

          <div>
            <label class="block font-medium">Breed:</label>
            <input
              v-model="pet.breed"
              required
              class="w-full border rounded p-2"
              placeholder="e.g.,Siamese"
            />
          </div>

          <div>
            <label class="block font-medium">Gender:</label>
            <select v-model="pet.gender" class="w-full border rounded p-2">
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

          <div>
            <label class="block font-medium">Behavior:</label>
            <textarea
              v-model="pet.behavior"
              placeholder="e.g., loyal, calm"
              class="w-full border rounded p-2"
              rows="4"
              cols="50"
            />
          </div>

          <div>
            <label class="block font-medium">Age:</label>
            <div class="flex space-x-2">
              <input
                type="number"
                v-model="ageInput"
                required
                class="w-1/2 border rounded p-2"
              />
              <select
                v-model="ageUnit"
                required
                class="w-1/2 border rounded p-2"
              >
                <option disabled>Choose one</option>
                <option v-for="age in ageChoice" :key="age" :value="age">
                  {{ age }}
                </option>
              </select>
            </div>
          </div>

          <div>
            <label class="block font-medium">Training:</label>
            <input
              v-model="pet.training"
              placeholder="e.g., basic commands"
              class="w-full border rounded p-2"
            />
          </div>

          <div>
            <label class="block font-medium">Health History:</label>
            <input
              v-model="pet.history.health"
              placeholder="e.g., minor skin allergy"
              class="w-full border rounded p-2"
            />
          </div>

          <div>
            <label class="block font-medium">Neutering:</label>
            <input
              v-model="pet.history.neutering"
              placeholder="e.g., no"
              class="w-full border rounded p-2"
            />
          </div>

          <div>
            <label class="block font-medium">Vaccination Status:</label>
            <select
              v-model="pet.history.vaccination"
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

          <div>
            <label class="block font-medium">Surgical History:</label>
            <textarea
              v-model="pet.history.surgical"
              placeholder="e.g., loyal, calm"
              class="w-full border rounded p-2"
              rows="4"
              cols="50"
            />
          </div>

          <div>
            <label class="block font-medium">Special Care:</label>
            <textarea
              v-model="pet.history.specialCare"
              placeholder="e.g., skin treatment"
              class="w-full border rounded p-2"
              rows="4"
              cols="50"
            />
          </div>
          <div class="flex justify-between">
            <RouterLink
              :to="
                isEditing
                  ? {
                      name: 'PetDetail',
                      params: { username: username, petId: petId },
                    }
                  : {
                      name: 'PetOwned',
                      params: { username: username },
                    }
              "
              @click="resetForm"
              class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Cancel
            </RouterLink>
            <button
              type="submit"
              class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              {{ isEditing ? "Update Pet" : "Add Pet" }}
            </button>
          </div>
        </form>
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
