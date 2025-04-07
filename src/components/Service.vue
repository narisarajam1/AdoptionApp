<script setup>
import { ref, onMounted } from "vue";
import { getAllData } from "@/libs/api";
import { useRouter } from "vue-router";
import { hashPassword } from "@/libs/app";

const router = useRouter();
const pets = ref([]);
const users = ref([]);
const currentUser = ref({});

const getAllPet = async () => {
  try {
    pets.value = await getAllData("pets");
  } catch (error) {
    console.log(error);
  }
};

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

onMounted(() => {
  getAllPet();
  getAllUser();
});
</script>

<template>
  <div>
    <!-- <RouterView
      @validateUser="validateUser"
      :pets="pets"
      :user="currentUser"
    ></RouterView> -->
    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        @validateUser="validateUser"
        :pets="pets"
        :user="currentUser"
      />
    </RouterView>
  </div>
</template>

<style scoped></style>
