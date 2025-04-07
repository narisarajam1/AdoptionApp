<script setup>
import Header from "./Header.vue";
import { ref, onMounted } from "vue";
import { getDataById, deleteData } from "@/libs/api";
import { useRoute, useRouter } from "vue-router";

const user = ref({});
const router = useRouter();
const {
  params: { userId },
} = useRoute();

const fetchUsers = async () => {
  try {
    user.value = await getDataById("users", userId);
  } catch (error) {
    console.error("Error fetching pets:", error);
  }
};
onMounted(async () => {
  fetchUsers();
});


const deleteAccount = async () => {
  if (confirm("Do you confirm to delete Account?")) {
    try {
      const ownedPet = props.user.pets.owned;
      const allPet = props.pets;
      for (let i = 0; i < ownedPet.length; i++) {
        const pet = allPet.find((pet) => pet.id === ownedPet[i]);
        deleteData("pets", pet.id);
      }
      deleteData("users", props.user.id);
      alert("Account deleted successfully!");
      router.push("/login");
    } catch (error) {
      console.error("Error deleting Account:", error);
      alert("Error deleting Account Please try again");
    }
  }
};

const editUser = () => {
  router.push({
    path: "/signup",
    query: { userId: user.id },
  });
};
</script>

<template>
  <Header />
  <div
    class="account-detail w-full mx-auto bg-pink-100 shadow-lg rounded-lg p-8 flex flex-col items-center"
  >
    <div class="w-full max-w-4xl bg-white p-8 rounded-lg shadow-md">
      <h1 class="text-5xl font-extrabold text-center text-gray-800 mb-8">
        User Profile
      </h1>
      <div class="flex justify-center">
        <button
          @click="$router.push('/login')"
          class="bg-white hover:bg-pink-400 hover:text-white text-pink-600 font-semibold py-2 px-6 mb-5 rounded-lg border border-pink-400 shadow"
        >
          Sign Out
        </button>
      </div>
      <div class="space-y-6">
        <div class="bg-gray-50 grid grid-cols-2 gap-6 p-6 rounded-lg shadow-sm">
          <div class="font-semibold text-pink-600">First Name:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.firstname }}
          </div>

          <div class="font-semibold text-pink-600">Last Name:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.lastname }}
          </div>

          <div class="font-semibold text-pink-600">Nickname:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.nickname }}
          </div>

          <div class="font-semibold text-pink-600">Age:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.age }}
          </div>

          <div class="font-semibold text-pink-600">Career:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.career }}
          </div>

          <div class="font-semibold text-pink-600">Gender:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.gender }}
          </div>

          <div class="font-semibold text-pink-600">Birthday:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.birthday }}
          </div>

          <div class="font-semibold text-pink-600">Phone:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.phone }}
          </div>

          <div class="font-semibold text-pink-600">Email:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.email }}
          </div>
        </div>
      </div>

      <div class="mt-8 space-y-6 bg-gray-50 p-6 rounded-lg shadow-sm">
        <h3 class="text-3xl font-semibold text-pink-600 mb-4">Address</h3>
        <div class="grid grid-cols-2 gap-6">
          <div class="font-semibold text-pink-500">Street:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.street }}
          </div>

          <div class="font-semibold text-pink-500">City:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.city }}
          </div>

          <div class="font-semibold text-pink-500">State:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.state }}
          </div>

          <div class="font-semibold text-pink-500">Zipcode:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.zipcode }}
          </div>

          <div class="font-semibold text-pink-500">Country:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.country }}
          </div>
        </div>
      </div>

      <div
        class="mt-10 flex justify-center space-x-4 border-t border-pink-200 pt-6"
      >
        <button
          @click="$router.push({ path: '/Signup', query: { userId } })"
          class="bg-pink-400 hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-lg shadow"
        >
          Edit
        </button>
        <button
          @click="deleteAccount"
          class="bg-red-400 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg shadow"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-shadow-md {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}
</style>
