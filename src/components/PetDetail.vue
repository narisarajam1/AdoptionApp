<script setup>
import { ref, onMounted } from "vue";
import Header from "./Header.vue";
import { deleteData, getDataById, updateSomeData } from "../libs/api";
import { useRoute, useRouter } from "vue-router";

const {
  params: { username, petId },
} = useRoute();
const props = defineProps({
  pets: Array,
  user: Object,
});

const router = useRouter();
const pet = ref({});

const fetchPets = async () => {
  try {
    pet.value = await getDataById("pets", petId);
  } catch (error) {
    console.error("Error fetching pets:", error);
  }
};

const deletePet = async () => {
  if (confirm("Are you sure you want to delete this pet?")) {
    try {
      const petDelete = await deleteData("pets", petId);
      const user = props.user;
      const newOwned = user.pets.owned;
      const index = newOwned.findIndex((idePet) => idePet === petDelete.id);
      newOwned.splice(index, 1);
      updateSomeData("users", props.user.id, {
        pets: {
          ...user.pets,
          owned: newOwned,
        },
      });
      alert("Pet deleted successfully!");
      router.push({
        name: "PetOwned",
        params: { username: props.user.username },
      });
    } catch (error) {
      console.error("Error deleting pet:", error);
    }
  }
};

onMounted(() => {
  fetchPets();
});
</script>

<template>
  <div>
    <Header :username="user.username" />
    <div class="min-h-screen bg-pink-100 flex flex-col items-center py-10">
      <div
        ref="container"
        class="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6"
      >
        <h1 class="text-5xl font-extrabold text-center text-gray-800 mb-8">
          Pet Details
        </h1>
        <img
          src=""
          alt="pet-img"
          class="w-500 h-fit object-cover rounded-lg border"
        />
        <div class="w-full max-w-3xl mt-6 space-y-6">
          <div class="mt-8 space-y-6 bg-gray-50 p-6 rounded-lg shadow-sm">
            <h3 class="text-3xl font-semibold text-pink-600 mb-4"></h3>
            <div class="grid grid-cols-2 gap-6">
              <div class="font-semibold text-pink-600">Name:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.name }}
              </div>

              <div class="font-semibold text-pink-600">Species:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.species }}
              </div>

              <div class="font-semibold text-pink-600">Age:</div>
              <div class="text-gray-900 text-lg font-medium">{{ pet.age }}</div>

              <div class="font-semibold text-pink-600">Gender:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.gender }}
              </div>

              <div class="font-semibold text-pink-600">Breed:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.breed }}
              </div>

              <div class="font-semibold text-pink-600">Status:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{
                  pet.status?.isAdopted
                    ? deletePet
                      ? "adopted"
                      : "available"
                    : null
                }}
              </div>

              <div class="font-semibold text-pink-600">Behavior:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.behavior }}
              </div>

              <div class="font-semibold text-pink-600">Training:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.training }}
              </div>
            </div>
          </div>

          <div class="mt-8 space-y-6 bg-gray-50 p-6 rounded-lg shadow-sm">
            <h3 class="text-3xl font-semibold text-pink-600 mb-4">History</h3>
            <div class="grid grid-cols-2 gap-6">
              <div class="font-semibold text-pink-600">Health History:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.history?.health }}
              </div>

              <div class="font-semibold text-pink-600">Neutering:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.history?.neutering }}
              </div>

              <div class="font-semibold text-pink-600">Vaccination Status:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.history?.vaccination }}
              </div>

              <div class="font-semibold text-pink-600">Surgical History:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.history?.surgical }}
              </div>

              <div class="font-semibold text-pink-600">Special Care:</div>
              <div class="text-gray-900 text-lg font-medium">
                {{ pet.history?.specialCare }}
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="pet.status?.ownedBy === user.id"
          class="flex justify-between items-center pt-7"
        >
          <RouterLink
            :to="{
              name: 'EditPet',
              params: { username: username, petId: pet.id },
            }"
          >
            <button
              class="bg-blue-500 text-white px-4 py-2 rounded-md shadow hover:bg-blue-600"
            >
              Edit
            </button></RouterLink
          >
          <button
            @click="deletePet"
            class="bg-red-500 text-white px-4 py-2 rounded-md shadow hover:bg-red-800"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
