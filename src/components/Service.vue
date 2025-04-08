<script setup>
import { ref, onMounted } from "vue";
import {
  getAllData,
  getDataById,
  deleteData,
  updateSomeData,
  createData,
} from "@/libs/api";
import { useRouter } from "vue-router";
import { hashPassword } from "@/libs/app";

const router = useRouter();
const pets = ref([]);
const users = ref([]);
const currentUser = ref({});
const petOwned = ref([]);
const petAdoption = ref([]);
const petFavorite = ref([]);

// User
const getAllUser = async () => {
  try {
    users.value = await getAllData("users");
  } catch (error) {
    console.log(error);
  }
};

const validateUser = (userLogin) => {
  try {
    currentUser.value = users.value.find(
      (user) =>
        user.username === userLogin.username &&
        user.password === hashPassword(userLogin.password)
    );
    if (currentUser.value !== undefined) {
      getAllPetOfUser();
      router.push({
        name: "Home",
        params: { username: currentUser.value.username },
      });
    } else {
      alert("Username or Password invalid!!");
    }
  } catch (error) {
    console.log(error);
  }
};

const deleteAccount = async (userId) => {
  if (confirm("Do you confirm to delete Account?")) {
    try {
      const ownedPet = currentUser.value.pets.owned;
      const allPet = pets.value;
      for (let i = 0; i < ownedPet.length; i++) {
        const petDeleted = allPet.find((pet) => pet.id === ownedPet[i]);
        if (!petDeleted.status.isAdopted) {
          deleteData("pets", petDeleted.id);
          const favoriteBy = petDeleted.status.favoriteBy;
          favoriteBy.forEach((idUser) => {
            const userUpdated = users.value.find((user) => user.id === idUser);
            const newFavorite = userUpdated.pets.favorite;
            const index = newFavorite.findIndex(
              (petId) => petId === petDeleted.id
            );
            newFavorite.splice(index, 1);
            updateSomeData("users", idUser, {
              pets: { ...userUpdated.pets, favorite: newFavorite },
            });
          });
        }
      }
      deleteData("users", userId);
      alert("Account deleted successfully!");
      router.push({ name: "Login" });
    } catch (error) {
      console.error("Error deleting Account:", error);
      alert("Error deleting Account Please try again");
    }
  }
};

const checkUsernameExists = async (username) => {
  try {
    const users = await getAllData("users");
    return users.some(user => user.username === username);
  } catch (error) {
    console.error("Error checking username:", error);
    return false;
  }
};

// Pet
const getPet = async (petId) => {
  try {
    const pet = getDataById("pets", petId);
    return pet;
  } catch (error) {
    console.log(error);
  }
};

const getAllPet = async () => {
  try {
    pets.value = await getAllData("pets");
  } catch (error) {
    console.log(error);
  }
};

const getAllPetOfUser = () => {
  petOwned.value = pets.value.filter((pet) =>
    currentUser.value.pets.owned.includes(pet.id)
  );
  petAdoption.value = pets.value.filter((pet) =>
    currentUser.value.pets.adoption.includes(pet.id)
  );
  petFavorite.value = pets.value.filter((pet) =>
    currentUser.value.pets.favorite.includes(pet.id)
  );
};

const deletePet = async (petId) => {
  if (confirm("Are you sure you want to delete this pet?")) {
    try {
      const petDelete = await deleteData("pets", petId);
      const newOwned = currentUser.value.pets.owned;
      const index = newOwned.findIndex((idePet) => idePet === petDelete.id);
      newOwned.splice(index, 1);
      updateSomeData("users", currentUser.value.id, {
        pets: {
          ...currentUser.value.pets,
          owned: newOwned,
        },
      });
      alert("Pet deleted successfully!");
      router.push({
        name: "PetOwned",
        params: { username: currentUser.value.username },
      });
      getAllPetOfUser();
      getAllPet();
    } catch (error) {
      console.error("Error deleting pet:", error);
    }
  }
};

const addEditPet = async (isEditing, petId, pet, ageInput, ageUnit) => {
  try {
    pet.age = `${ageInput} ${ageUnit}`;
    if (isEditing) {
      updateSomeData("pets", petId, pet);
      alert("Pet has been updated successfully!");
      router.push({
        name: "PetDetail",
        params: { username: username, petId: petId },
      });
    } else {
      const newOwned = currentUser.value.pets.owned;
      pet.status = {
        isAdopted: false,
        ownedBy: currentUser.value.id,
        favoriteBy: [],
      };
      const newPet = await createData("pets", pet);
      newOwned.push(newPet.id);
      updateSomeData("users", currentUser.value.id, {
        pets: { ...currentUser.value.pets, owned: newOwned },
      });
      alert("Pet has been added successfully!");
      router.push({
        name: "PetOwned",
        params: { username: currentUser.value.username },
      });
    }
    getAllPet();
    getAllPetOfUser();
  } catch (error) {
    console.error("Error saving pet:", error);
  }
};

const adoptPet = async (petId) => {
  try {
    const newAdoption = currentUser.value.pets.adoption;
    newAdoption.push(petId);
    updateSomeData("pets", petId, {
      status: {
        isAdopted: true,
        ...petToUpdate.status,
      },
    });
    updateSomeData("users", currentUser.value.id, {
      pets: {
        ...currentUser.value.pets,
        adoption: newAdoption,
      },
    });
    // use toggle favorite
    toggleFavorite(petId);
  } catch (error) {
    console.error("Failed to adopt pet:", error);
  }
};

const toggleFavorite = async (petId) => {
  try {
    let newFavorite = [];
    let index = 0;
    if (
      currentUser.value.pets.favorite.includes(petId) ||
      currentUser.value.pets.adoption.includes(petId)
    ) {
      // remove from favorite pet of user
      newFavorite = currentUser.value.pets.favorite;
      index = newFavorite.findIndex((idPet) => idPet === petId);
      if (index !== -1) {
        newFavorite.splice(index, 1);
      }
    } else {
      // add to favorite pet of user
      newFavorite = currentUser.value.pets.favorite;
      newFavorite.push(petId);
    }
    updateSomeData("users", currentUser.value.id, {
      pets: {
        favorite: newFavorite,
        ...currentUser.value.pets,
      },
    });
    getAllPetOfUser();
    getAllPet();
  } catch (error) {
    console.log(error);
  }
};

onMounted(() => {
  getAllPet();
  getAllUser();
});
console.log("adasdasd");
</script>

<template>
  <div>
    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        :pets="pets"
        :user="currentUser"
        :petAdoption="petAdoption"
        :petOwned="petOwned"
        :petFavorite="petFavorite"
        :checkUsernameExists="checkUsernameExists"
        @validateUser="validateUser"
        @deletePet="deletePet"
        @addEditPet="addEditPet"
        @deleteAccount="deleteAccount"
        @adoptPet="adoptPet"
        @toggleFavoritePet="toggleFavorite"
      />
    </RouterView>
  </div>
</template>

<style scoped></style>
