<script setup>
import { ref, onMounted } from "vue";
import { getAllData } from "@/libs/api";
import { useRouter } from "vue-router";

const router = useRouter();
const pets = ref([]);
const getAllPet = async () => {
  pets.value = await getAllData("pets");
};

const getAllAccountUser = async () => {
  try {
    const users = await getAllData("users");
    return users;
  } catch (error) {
    console.log(error);
  }
};

const validateUser = async (userLogin) => {
  try {
    const users = await getAllAccountUser();
    const currentUser = users.filter(
      (user) =>
        user.username === userLogin.username &&
        user.password === userLogin.password
    );
    const pass = currentUser.length !== 0 ? true : false;
    if (pass) {
      router.push({ name: "Home", params: { userId: currentUser[0].id } });
    } else {
      alert("Username or Password invalid!!");
    }
  } catch (error) {
    console.log(error);
  }
};
const getMessage = () => {
  console.log("Monkey Hello !!!!");
};
onMounted(async () => await getAllPet());
</script>

<template>
  <div>
    <RouterView @validateUser="validateUser" :message="getMessage"></RouterView>
  </div>
</template>

<style scoped></style>
