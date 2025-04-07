<script setup>
import Header from "./Header.vue";
import { ref, onMounted } from "vue";
import { getDataById, deleteData, getAllData } from "@/libs/api";
import { useRoute, useRouter } from "vue-router";

const user = ref({});
const pets = ref([]);
const router = useRouter();
const route = useRoute();
const username = route.params.username;

const fetchUser = async () => {
  try {
    const allUsers = await getAllData("users");
    const foundUser = allUsers.find((u) => u.username === username);

    if (foundUser) {
      user.value = await getDataById("users", foundUser.id);
      pets.value = await getAllData("pets");
    } else {
      console.error("User not found with username:", username);
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
  }
};

onMounted(async () => {
  await fetchUser();
});

const deleteAccount = async () => {
  if (confirm("Do you confirm to delete Account?")) {
    try {
      if (user.value && user.value.pets && user.value.pets.owned) {
        const ownedPet = user.value.pets.owned;

        for (let i = 0; i < ownedPet.length; i++) {
          const pet = pets.value.find((pet) => pet.id === ownedPet[i]);
          if (pet) {
            await deleteData("pets", pet.id);
          }
        }
      }
      await deleteData("users", user.value.id);
      alert("Account deleted successfully!");
      router.push({ name: "Login" });
    } catch (error) {
      console.error("Error deleting Account:", error);
      alert("Error deleting Account Please try again");
    }
  }
};

const editUser = () => {
  router.push({
    path: `/${username}/account/edit`,
    query: { userId: user.value.id },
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
          @click="$router.push({ name: 'Login' })"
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
            {{ user.information?.dob }}
          </div>

          <div class="font-semibold text-pink-600">Phone:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.telephone }}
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

          <div class="font-semibold text-pink-500">Country:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.country }}
          </div>

          <div class="font-semibold text-pink-500">Post code:</div>
          <div class="text-gray-900 text-lg font-medium">
            {{ user.information?.address?.postCode }}
          </div>
        </div>
      </div>

      <div
        class="mt-10 flex justify-center space-x-4 border-t border-pink-200 pt-6"
      >
        <button
          @click="editUser"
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
