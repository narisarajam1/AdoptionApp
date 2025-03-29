<script setup>
import { ref, reactive, computed } from "vue";
import { useRouter } from "vue-router";
import { createData } from "@/libs/api";

const router = useRouter();
const step = ref(1);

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
const username = ref("");
const password = ref("");
const confirmPassword = ref("");
const telephone = ref("");
const email = ref("");

const showForm = ref(true);
const showPassword = ref(false);
const showConfirmPassword = ref(false);

// Validation states
const errors = reactive({
  firstname: "",
  lastname: "",
  username: "",
  password: "",
  confirmPassword: "",
  email: "",
});

// Check if form fields are valid
const isFormValid = computed(() => {
  // Form 1 validation
  if (step.value === 1) {
    return (
      firstname.value.trim() !== "" &&
      lastname.value.trim() !== "" &&
      gender.value !== ""
    );
  }

  // Form 2 validation
  if (step.value === 2) {
    return (
      address.value.trim() !== "" &&
      city.value.trim() !== "" &&
      country.value.trim() !== ""
    );
  }

  // Form 3 validation
  if (step.value === 3) {
    return (
      username.value.trim() !== "" &&
      password.value.trim() !== "" &&
      confirmPassword.value.trim() !== "" &&
      email.value.trim() !== "" &&
      password.value === confirmPassword.value
    );
  }

  return false;
});

const validateForm = () => {
  // Reset errors
  Object.keys(errors).forEach((key) => {
    errors[key] = "";
  });

  let valid = true;

  if (step.value === 3) {
    if (username.value.trim() === "") {
      errors.username = "Username is required";
      valid = false;
    }

    if (password.value.trim() === "") {
      errors.password = "Password is required";
      valid = false;
    }

    if (confirmPassword.value.trim() === "") {
      errors.confirmPassword = "Please confirm your password";
      valid = false;
    } else if (password.value !== confirmPassword.value) {
      errors.confirmPassword = "Passwords do not match";
      valid = false;
    }

    if (email.value.trim() === "") {
      errors.email = "Email is required";
      valid = false;
    } else if (!validateEmail(email.value)) {
      errors.email = "Please enter a valid email";
      valid = false;
    }
  }

  return valid;
};

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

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
  // Navigate to login page
  router.push("/login");
};

const nextStep = () => {
  step.value++;
};

const prevStep = () => {
  step.value--;
};

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value;
};

const saveUser = async () => {
  if (!validateForm()) {
    return;
  }

  try {
    const userData = {
      firstname: firstname.value,
      lastname: lastname.value,
      nickname: nickname.value,
      dob: dob.value,
      career: career.value,
      gender: gender.value,
      address: address.value,
      street: street.value,
      city: city.value,
      state: state.value,
      country: country.value,
      postCode: postCode.value,
      username: username.value,
      password: password.value,
      telephone: telephone.value,
      email: email.value,
    };

    const result = await createData("users", userData);
    console.log("User created:", result);

    router.push("/login");
  } catch (error) {
    console.error("Error creating user:", error);
  }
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
        class="pic-sign w-2/4 bg-[rgba(231,170,194,255)] p-6 flex flex-col items-center text-center rounded-l-lg"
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
              } flex items-center justify-center cursor-pointer hover:bg-pink-400 transition-colors`"
              @click="step = 1"
            >
              1
            </div>
            <div class="w-20 h-1 bg-gray-300"></div>
            <div
              :class="`w-10 h-10 rounded-full ${
                step === 2
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center cursor-pointer hover:bg-pink-400 transition-colors`"
              @click="step = 2"
            >
              2
            </div>
            <div class="w-20 h-1 bg-gray-300"></div>
            <div
              :class="`w-10 h-10 rounded-full ${
                step === 3
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center cursor-pointer hover:bg-pink-400 transition-colors`"
              @click="step = 3"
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
            <span v-if="errors.firstname" class="text-red-500 text-sm">{{
              errors.firstname
            }}</span>
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Last Name</label>
            <input
              v-model="lastname"
              type="text"
              class="bg-pink-100 focus:bg-white w-96 flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
            <span v-if="errors.lastname" class="text-red-500 text-sm">{{
              errors.lastname
            }}</span>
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
              placeholder="DD/MM/YYYY"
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
            <div class="flex space-x-8">
              <label class="flex items-center space-x-2">
                <input
                  v-model="gender"
                  type="radio"
                  value="Male"
                  class="form-radio"
                />
                <span class="ml-2">Male</span>
              </label>
              <label class="flex items-center space-x-2">
                <input
                  v-model="gender"
                  type="radio"
                  value="Female"
                  class="form-radio"
                />
                <span class="ml-2">Female</span>
              </label>
            </div>
          </div>
          <button
            @click.prevent="nextStep"
            :disabled="!isFormValid"
            :class="`mt-4 w-full py-2 rounded-full duration-200 ease-in hover:cursor-pointer ${
              isFormValid
                ? 'bg-[#ec81ac] text-white hover:bg-pink-500 hover:text-black'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`"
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
              class="bg-orange-400 text-white px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer hover:bg-orange-500 hover:text-black"
            >
              Back
            </button>
            <button
              @click.prevent="nextStep"
              :disabled="!isFormValid"
              :class="`px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer ${
                isFormValid
                  ? 'bg-[#ec81ac] text-white hover:bg-pink-500 hover:text-black'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`"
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
            <span v-if="errors.username" class="text-red-500 text-sm">{{
              errors.username
            }}</span>
          </div>
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Password</label>

            <div class="relative flex-1">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />

              <!-- ปุ่มรูปตา -->
              <button
                @click.prevent="togglePasswordVisibility"
                type="button"
                class="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                <svg
                  v-if="showPassword"
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              </button>
            </div>

            <span v-if="errors.password" class="text-red-500 text-sm">{{
              errors.password
            }}</span>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Password</label>

            <div class="relative flex-1">
              <input
                v-model="confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <button
                @click.prevent="toggleConfirmPasswordVisibility"
                type="button"
                class="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                <svg
                  v-if="showConfirmPassword"
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <svg
                  v-else
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              </button>
            </div>

            <span v-if="errors.confirmPassword" class="text-red-500 text-sm">{{
              errors.confirmPassword
            }}</span>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Email</label>
            <input
              v-model="email"
              type="email"
              class="bg-pink-100 focus:bg-white flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
            <span v-if="errors.email" class="text-red-500 text-sm">{{
              errors.email
            }}</span>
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
              class="bg-orange-400 text-white px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer hover:bg-orange-500 hover:text-black"
            >
              Back
            </button>
            <button
              @click.prevent="saveUser"
              :disabled="!isFormValid"
              :class="`px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer ${
                isFormValid
                  ? 'bg-[#ec81ac] text-white hover:bg-pink-500 hover:text-black'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pic-sign {
  background-image: url("../assets/imgs/pic-signup.jpg");
  background-color: rgba(231, 170, 194, 255);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center bottom;
}
input[type="radio"] {
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border: 1px solid #ccc;
  border-radius: 50%;
  outline: none;
  margin: 0;
}
input[type="radio"]:checked {
  border: 6px solid #ec81ac;
  background-color: white;
}
input[type="radio"]:focus {
  box-shadow: none;
}
</style>
