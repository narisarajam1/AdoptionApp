<script setup>
import { ref, onMounted } from "vue";
import {
  getAllData,
  getDataById,
  deleteData,
  updateSomeData,
  createData,
  updateAllData,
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

const getUser = async (userId) => {
  try {
    currentUser.value = await getDataById("users", userId);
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
      const ownedPet = [...currentUser.value.pets.owned];
      if (ownedPet.length !== 0) {
        for (let i = 0; i < ownedPet.length; i++) {
          const petDeleted = pets.value.find((pet) => pet.id === ownedPet[i]);
          if (!petDeleted.status.isAdopted) {
            await deleteData("pets", ownedPet[i]);
            if (petDeleted.status.favoriteBy.length !== 0) {
              const favoriteBy = petDeleted.status.favoriteBy;
              favoriteBy.forEach((idUser) => {
                const user = users.value.find((user) => user.id === idUser);
                const newFavorite = user.pets.favorite.filter(
                  (idPet) => idPet !== petDeleted.id
                );
                updateSomeData("users", idUser, {
                  pets: { ...user.pets, favorite: newFavorite },
                });
              });
            }
          }
        }
      }
      deleteData("users", userId);
      alert("Account deleted successfully!");
      await getAllUser();
      await getAllPet();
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
    return users.some((user) => user.username === username);
  } catch (error) {
    console.error("Error checking username:", error);
    return false;
  }
};

const saveUser = async (userData) => {
  try {
    const usernameExists = await checkUsernameExists(userData.username);
    if (usernameExists) {
      alert("This username already exists, Please choose a different one.");
      return { success: false, error: "username_exists" };
    }

    const userDataToSave = {
      username: userData.username,
      password: hashPassword(userData.password),
      information: userData.information,
      pets: {
        favorite: [],
        adoption: [],
        owned: [],
      },
    };

    const result = await createData("users", userDataToSave);
    console.log("User created:", result);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error creating user:", error);
    alert("Error creating user: " + error.message);
    return { success: false, error: error };
  }
};

const updateUser = async (userId, userData) => {
  try {
    const currentUserData = await getDataById("users", userId);
    if (currentUserData.username !== userData.username) {
      const usernameExists = await checkUsernameExists(userData.username);
      if (usernameExists) {
        return { success: false, error: "username_exists" };
      }
    }

    const userDataToUpdate = {
      username: userData.username,
      information: userData.information,
    };

    if (userData.password && userData.password.trim() !== "") {
      userDataToUpdate.password = hashPassword(userData.password);
    }

    const result = await updateAllData("users", userId, userDataToUpdate);
    console.log("User updated:", result);
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating user:", error);
    return { success: false, error: error };
  }
};

// Pet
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
      const newOwned = currentUser.value.pets.owned.filter(
        (id) => id !== petId
      );
      await updateSomeData("users", currentUser.value.id, {
        pets: {
          ...currentUser.value.pets,
          owned: newOwned,
        },
      });
      const petDeleted = await deleteData("pets", petId);
      if (petDeleted.status.favoriteBy.length !== 0) {
        const favoriteBy = petDeleted.status.favoriteBy;
        favoriteBy.forEach((idUser) => {
          const user = users.value.find((user) => user.id === idUser);
          const newFavorite = user.pets.favorite.filter(
            (idPet) => idPet !== petDeleted.id
          );
          updateSomeData("users", idUser, {
            pets: { ...user.pets, favorite: newFavorite },
          });
        });
      }
      alert("Pet deleted successfully!");
      await getAllUser();
      await getAllPet();
      await getUser(currentUser.value.id);
      getAllPetOfUser();
      router.push({
        name: "PetOwned",
        params: { username: currentUser.value.username },
      });
    } catch (error) {
      console.error("Error deleting pet:", error);
    }
  }
};

const addEditPet = async (isEditing, petId, pet, ageInput, ageUnit) => {
  try {
    pet.age = `${ageInput} ${ageUnit}`;
    if (isEditing) {
      await updateSomeData("pets", petId, pet);
      alert("Pet has been updated successfully!");
    } else {
      pet.status = {
        favoriteBy: [],
        isAdopted: false,
        ownedBy: currentUser.value.id,
      };
      const newPet = await createData("pets", pet);
      const newOwned = [...currentUser.value.pets.owned, newPet.id];
      await updateSomeData("users", currentUser.value.id, {
        pets: { ...currentUser.value.pets, owned: newOwned },
      });
      alert("Pet has been added successfully!");
    }
    await getAllUser();
    await getAllPet();
    await getUser(currentUser.value.id);
    getAllPetOfUser();
    if (isEditing) {
      router.push({
        name: "PetDetail",
        params: { username: currentUser.value.username, petId: petId },
      });
    } else {
      router.push({
        name: "PetOwned",
        params: { username: currentUser.value.username },
      });
    }
  } catch (error) {
    console.error("Error saving pet:", error);
  }
};

const adoptPet = async (petId) => {
  try {
    const pet = pets.value.find((pet) => pet.id === petId);
    const newAdoption = [...currentUser.value.pets.adoption, petId];
    await updateSomeData("pets", petId, {
      status: {
        ...pet.status,
        isAdopted: true,
      },
    });
    await updateSomeData("users", currentUser.value.id, {
      pets: {
        ...currentUser.value.pets,
        adoption: newAdoption,
      },
    });

    if (currentUser.value.pets.favorite.includes(petId)) {
      await getAllPet();
      await getUser(currentUser.value.id);
      await removeFavoritePet(petId);
    } else {
      await getAllUser();
      await getAllPet();
      await getUser(currentUser.value.id);
      getAllPetOfUser();
    }
  } catch (error) {
    console.error("Failed to adopt pet:", error);
  }
};

const toggleFavorite = async (petId) => {
  try {
    if (currentUser.value.pets.favorite.includes(petId)) {
      // remove from favorite pet of user
      await removeFavoritePet(petId);
    } else {
      // add to favorite pet of user
      await addFavoritePet(petId);
    }
  } catch (error) {
    console.log(error);
  }
};

const addFavoritePet = async (petId) => {
  const pet = pets.value.find((pet) => pet.id === petId);
  const newFavorite = [...currentUser.value.pets.favorite, petId];
  const newFavoriteBy = [...pet.status.favoriteBy, currentUser.value.id];
  await updateSomeData("users", currentUser.value.id, {
    pets: {
      ...currentUser.value.pets,
      favorite: newFavorite,
    },
  });

  await updateSomeData("pets", petId, {
    status: {
      ...pet.status,
      favoriteBy: newFavoriteBy,
    },
  });
  await getAllUser();
  await getAllPet();
  await getUser(currentUser.value.id);
  getAllPetOfUser();
};

const removeFavoritePet = async (petId) => {
  const pet = pets.value.find((pet) => pet.id === petId);
  const newFavorite = currentUser.value.pets.favorite.filter(
    (id) => id !== petId
  );
  const newFavoriteBy = pet.status.favoriteBy.filter(
    (id) => id !== currentUser.value.id
  );
  await updateSomeData("users", currentUser.value.id, {
    pets: {
      ...currentUser.value.pets,
      favorite: newFavorite,
    },
  });

  await updateSomeData("pets", petId, {
    status: {
      ...pet.status,
      favoriteBy: newFavoriteBy,
    },
  });

  await getAllUser();
  await getAllPet();
  await getUser(currentUser.value.id);
  getAllPetOfUser();
};

onMounted(async () => {
  await getAllPet();
  await getAllUser();
  console.log("onmounted");
});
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
        @saveUser="saveUser"
        @updateUser="updateUser"
      />
    </RouterView>
  </div>
</template>

<style scoped></style>
