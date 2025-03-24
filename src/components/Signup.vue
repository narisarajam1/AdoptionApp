<script setup>
import { ref } from "vue";

const step = ref(1); // ใช้สำหรับควบคุมการแสดงผลของแต่ละหน้า

//form1
const firstname = ref("");
const lastname = ref("");
const nickname = ref("");
const dob = ref("");
const career = ref("");
const gender = ref("");

//form2
const address = ref("");
const street = ref("");
const city = ref("");
const state = ref("");
const country = ref("");
const postCode = ref("");

//form3
const username = ref("")
const password = ref("")
const confirmPassword = ref("")
const telephone = ref("");
const email = ref("");

const showForm = ref(true);

const clearFirstStepForm = () => {
  firstname.value = "";
  lastname.value = "";
  nickname.value = "";
  dob.value = "";
  career.value = "";
  gender.value = "";
};

const clearSecondStepForm = () => {
  address.value = "";
  street.value = "";
  city.value = "";
  state.value = "";
  country.value = "";
  postCode.value = "";
};

const clearThirdStepForm = () => {
  username.value = "";
  password.value = "";
  confirmPassword.value = "";
  telephone.value = "";
  email.value = "";
};

const closeForm = () => {
  showForm.value = false;
};

const nextStep = () => {
  step.value++;
};

const prevStep = () => {
  step.value--;
};
</script>

<template>
  <div
    class="flex h-screen w-screen items-center justify-center bg-gray-100 font-mono"
  >
    <div
      class="flex w-full h-full overflow-hidden rounded-lg bg-white shadow-lg relative"
    >
      <button
        @click="closeForm"
        class="text-xl fixed top-4 right-4 z-50 bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-300 transition-colors hover:scale-110"
      >
        ✕ Close
      </button>
      <div
        class="w-2/4 bg-[rgba(231,170,194,255)] p-6 flex flex-col items-center text-center rounded-l-lg"
      ></div>

      <div class="w-3/5 pl-60 pr-60 flex flex-col justify-center">
        <div class="text-center mb-10">
          <h1 class="text-6xl">Welcome to MEPET!</h1>
          <h3 class="text-3xl pt-7 text-pink-600">create your account</h3>
        </div>

        <div class="flex justify-center items-center mb-20">
          <div class="flex items-center space-x-4">
            <div
              :class="`w-10 h-10 rounded-full ${
                step === 1
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center`"
            >
              1
            </div>
            <div class="w-20 h-1 bg-gray-300"></div>
            <div
              :class="`w-10 h-10 rounded-full ${
                step === 2
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center`"
            >
              2
            </div>
            <div class="w-20 h-1 bg-gray-300"></div>
            <div
              :class="`w-10 h-10 rounded-full ${
                step === 3
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center`"
            >
              3
            </div>
          </div>
        </div>

        <div class="relative">
          <button
            v-if="step === 1"
            @click.prevent="clearFirstStepForm"
            class="absolute -top-14 right-0 w-20 h-10 rounded-lg text-2xl text-gray-600 bg-gray-300 duration-200 ease-in hover:cursor-pointer hover:bg-red-500 hover:text-white hover:font-medium"
          >
            Clear
          </button>
        </div>

        <!-- Form1 -->
        <form v-if="step === 1" class="text-2xl space-y-8">
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">First Name</label>
            <input
              v-model="firstname"
              type="text"
              class="bg-pink-100 focus:bg-white w-96 flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Last Name</label>
            <input
              v-model="lastname"
              type="text"
              class="bg-pink-100 focus:bg-white w-96 flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Nickname</label>
            <input
              v-model="nickname"
              type="text"
              class="bg-pink-100 focus:bg-white w-96 flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Date of Birth</label>
            <input
              v-model="dob"
              type="date"
              class="bg-pink-100 focus:bg-white w-96 flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Career</label>
            <input
              v-model="career"
              type="text"
              class="bg-pink-100 focus:bg-white w-96 flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Gender</label>
            <div class="flex space-x-4">
              <label class="flex items-center space-x-2">
                <input
                  v-model="gender"
                  type="radio"
                  value="Male"
                  class="form-radio"
                />
                <span>Male</span>
              </label>
              <label class="flex items-center space-x-2">
                <input
                  v-model="gender"
                  type="radio"
                  value="Female"
                  class="form-radio"
                />
                <span>Female</span>
              </label>
            </div>
          </div>
          <button
            @click.prevent="nextStep"
            class="mt-4 w-full bg-pink-400 text-white py-2 rounded-full"
          >
            Next
          </button>
        </form>

        
        <!-- Form2 -->
        <div class="relative">
          <button
            v-if="step === 2"
            @click.prevent="clearSecondStepForm"
            class="absolute -top-14 right-0 w-20 h-10 rounded-lg text-2xl text-gray-600 bg-gray-300 duration-200 ease-in hover:cursor-pointer hover:bg-red-500 hover:text-white hover:font-medium"
          >
            Clear
          </button>
        </div>
        <form v-if="step === 2" class="text-2xl space-y-8">
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Address</label>
            <input
              v-model="address"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Street</label>
            <input
              v-model="street"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">City</label>
            <input
              v-model="city"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">State</label>
            <input
              v-model="state"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Country</label>
            <input
              v-model="country"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Post Code</label>
            <input
              v-model="postCode"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="mt-6 flex justify-between">
            <button
              @click.prevent="prevStep"
              class="bg-orange-400 text-white px-4 py-2 rounded"
            >
              Back
            </button>
            <button
            @click.prevent="nextStep"
            class="bg-pink-400 text-white px-4 py-2 rounded"
          >
            Next
          </button>
          </div>
        </form>

        
        <!-- Form3 -->
        <div class="relative">
          <button
            v-if="step === 3"
            @click.prevent="clearThirdStepForm"
            class="absolute -top-14 right-0 w-20 h-10 rounded-lg text-2xl text-gray-600 bg-gray-300 duration-200 ease-in hover:cursor-pointer hover:bg-red-500 hover:text-white hover:font-medium"
          >
            Clear
          </button>
        </div>
        <form v-if="step === 3" class="text-2xl space-y-8">
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Username</label>
            <input
              v-model="username"
              type="text"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Password</label>
            <input
              v-model="password"
              type="password"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Confirm Password</label>
            <input
              v-model="confirmPassword"
              type="password"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Email</label>
            <input
              v-model="email"
              type="email"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Telephone</label>
            <input
              v-model="telephone"
              type="tel"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          </div>
          
          <div class="mt-6 flex justify-between">
            <button
              @click.prevent="prevStep"
              class="bg-orange-400 text-white px-4 py-2 rounded"
            >
              Back
            </button>
            <button
              type="submit"
              class="bg-green-500 text-white px-4 py-2 rounded"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
