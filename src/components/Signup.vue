<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import {
  createData,
  getDataById,
  updateSomeData,
  getAllData,
} from "@/libs/api";
import { hashPassword, unhashPassword } from "@/libs/app.js";

const props = defineProps({
  user: Object,
  isEditMode: Boolean,
});

const router = useRouter();
const step = ref(1);
const userId = ref(null);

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

const showPassword = ref(false);
const showConfirmPassword = ref(false);

//Validation states
const errors = reactive({
  //Form 1
  firstname: "",
  lastname: "",
  nickname: "",
  dob: "",
  career: "",
  gender: "",

  //Form 2
  street: "",
  city: "",
  state: "",
  country: "",
  postCode: "",

  //Form 3
  username: "",
  password: "",
  confirmPassword: "",
  telephone: "",
  email: "",
});

onMounted(async () => {
  userId.value = props.user.id;
  await fetchUserData();
});

const fetchUserData = async () => {
  try {
    const userData = await getDataById("users", userId.value);
    firstname.value = userData.information.firstname || "";
    lastname.value = userData.information.lastname || "";
    nickname.value = userData.information.nickname || "";
    dob.value = userData.information.dob || "";
    career.value = userData.information.career || "";
    gender.value = userData.information.gender || "";

    street.value = userData.information.address.street || "";
    city.value = userData.information.address.city || "";
    state.value = userData.information.address.state || "";
    country.value = userData.information.address.country || "";
    postCode.value = userData.information.address.postCode || "";

    username.value = userData.username || "";
    telephone.value = userData.information.telephone || "";
    email.value = userData.information.email || "";

    if (userData.password) {
      password.value = unhashPassword(userData.password);
      confirmPassword.value = unhashPassword(userData.password);
    } else {
      password.value = "";
      confirmPassword.value = "";
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
  }
};

const isFormValid = computed(() => {
  // Form 1 validation
  if (step.value === 1) {
    return (
      firstname.value.trim() !== "" &&
      lastname.value.trim() !== "" &&
      nickname.value.trim() !== "" &&
      dob.value.trim() !== "" &&
      career.value.trim() !== "" &&
      gender.value !== ""
    );
  }

  // Form 2 validation
  if (step.value === 2) {
    return (
      street.value.trim() !== "" &&
      city.value.trim() !== "" &&
      state.value.trim() !== "" &&
      country.value.trim() !== "" &&
      postCode.value.trim() !== ""
    );
  }

  // Form 3 validation
  if (step.value === 3) {
    if (props.isEditMode) {
      if (password.value.trim() !== "" || confirmPassword.value.trim() !== "") {
        return (
          username.value.trim() !== "" &&
          telephone.value.trim() !== "" &&
          email.value.trim() !== "" &&
          password.value === confirmPassword.value
        );
      } else {
        return (
          username.value.trim() !== "" &&
          telephone.value.trim() !== "" &&
          email.value.trim() !== ""
        );
      }
    } else {
      return (
        username.value.trim() !== "" &&
        password.value.trim() !== "" &&
        confirmPassword.value.trim() !== "" &&
        telephone.value.trim() !== "" &&
        email.value.trim() !== "" &&
        password.value === confirmPassword.value
      );
    }
  }

  return false;
});

const validateForm = () => {
  Object.keys(errors).forEach((key) => {
    errors[key] = "";
  });

  let valid = true;

  //Form 1 validation
  if (firstname.value.trim() === "") {
    errors.firstname = "First name is required";
    valid = false;
  }

  if (lastname.value.trim() === "") {
    errors.lastname = "Last name is required";
    valid = false;
  }

  if (nickname.value.trim() === "") {
    errors.nickname = "Nickname is required";
    valid = false;
  }

  if (dob.value.trim() === "") {
    errors.dob = "Date of birth is required";
    valid = false;
  }

  if (career.value.trim() === "") {
    errors.career = "Career is required";
    valid = false;
  }

  if (gender.value === "") {
    errors.gender = "Please select your gender";
    valid = false;
  }

  //Form 2 validation
  if (street.value.trim() === "") {
    errors.street = "Street is required";
    valid = false;
  }

  if (city.value.trim() === "") {
    errors.city = "City is required";
    valid = false;
  }

  if (state.value.trim() === "") {
    errors.state = "State is required";
    valid = false;
  }

  if (country.value.trim() === "") {
    errors.country = "Country is required";
    valid = false;
  }

  if (postCode.value.trim() === "") {
    errors.postCode = "Post code is required";
    valid = false;
  }

  //Form 3 validation
  if (username.value.trim() === "") {
    errors.username = "Username is required";
    valid = false;
  }

  if (!props.isEditMode || password.value.trim() !== "") {
    if (password.value.trim() === "" && !props.isEditMode) {
      errors.password = "Password is required";
      valid = false;
    } else if (password.value.trim() !== "" && password.value.length < 8) {
      errors.password = "Password must be at least 8 characters long";
      valid = false;
    }

    if (confirmPassword.value.trim() === "" && !props.isEditMode) {
      errors.confirmPassword = "Please confirm your password";
      valid = false;
    } else if (
      password.value !== confirmPassword.value &&
      (password.value.trim() !== "" || confirmPassword.value.trim() !== "")
    ) {
      errors.confirmPassword = "Passwords do not match";
      valid = false;
    }
  }

  if (telephone.value.trim() === "") {
    errors.telephone = "Telephone is required";
    valid = false;
  }

  if (email.value.trim() === "") {
    errors.email = "Email is required";
    valid = false;
  } else if (!validateEmail(email.value)) {
    errors.email = "Please enter a valid email";
    valid = false;
  }

  return valid;
};

const validateEmail = (email) => {
  return email.includes("@");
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
    if (
      errors.firstname ||
      errors.lastname ||
      errors.nickname ||
      errors.dob ||
      errors.career ||
      errors.gender
    ) {
      step.value = 1;
      return;
    } else if (
      errors.street ||
      errors.city ||
      errors.state ||
      errors.country ||
      errors.postCode
    ) {
      step.value = 2;
      return;
    } else {
      step.value = 3;
      return;
    }
  }
  const usernameExists = await checkUsernameExists();
  if (usernameExists) {
    step.value = 3;
    return;
  }
  try {
    const userData = {
      username: username.value,
      password: hashPassword(password.value),
      information: {
        firstname: firstname.value,
        lastname: lastname.value,
        nickname: nickname.value,
        dob: dob.value,
        career: career.value,
        gender: gender.value,
        telephone: telephone.value,
        email: email.value,
        address: {
          street: street.value,
          city: city.value,
          state: state.value,
          country: country.value,
          postCode: postCode.value,
        },
      },
      pets: {
        favorite: [],
        adoption: [],
        owned: [],
      },
    };
    const result = await createData("users", userData);
    console.log("User created:", result);
    router.push({ name: "Login" });
  } catch (error) {
    console.error("Error creating user:", error);
  }
};

const checkUsernameExists = async () => {
  if (username.value.trim() === "") return false;
  try {
    const users = await getAllData("users");
    const userExists = users.some((user) => user.username === username.value);
    if (userExists) {
      errors.username =
        "Username already exists. Please choose another username.";
      return true;
    }
    return false;
  } catch (error) {
    console.error("Error checking username:", error);
    return false;
  }
};
const updateUser = async () => {
  if (!validateForm()) {
    if (
      errors.firstname ||
      errors.lastname ||
      errors.nickname ||
      errors.dob ||
      errors.career ||
      errors.gender
    ) {
      step.value = 1;
      return;
    } else if (
      errors.street ||
      errors.city ||
      errors.state ||
      errors.country ||
      errors.postCode
    ) {
      step.value = 2;
      return;
    } else {
      step.value = 3;
      return;
    }
  }
  try {
    const userData = {
      username: username.value,
      information: {
        firstname: firstname.value,
        lastname: lastname.value,
        nickname: nickname.value,
        dob: dob.value,
        career: career.value,
        gender: gender.value,
        telephone: telephone.value,
        email: email.value,
        address: {
          street: street.value,
          city: city.value,
          state: state.value,
          country: country.value,
          postCode: postCode.value,
        },
      },
    };

    if (password.value.trim() !== "") {
      userData.password = hashPassword(password.value);
    }
    const usernameExists = await checkUsernameExists();
    if (usernameExists) {
      step.value = 3;
      return;
    }
    const result = await updateSomeData("users", userId.value, userData);
    console.log("User updated:", result);
    router.push(`/${username.value}/account`);
  } catch (error) {
    console.error("Error updating user:", error);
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
        @click="
          !isEditMode
            ? $router.push({ name: 'Login' })
            : $router.push({
                name: 'AccountDetail',
                params: { username: user.username },
              })
        "
        class="fixed top-4 right-4 z-50 bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-300 transition-colors hover:scale-110"
      >
        ✕ Close
      </button>
      <div
        class="pic-sign w-2/3 bg-[rgba(231,170,194,255)] p-6 flex flex-col items-center text-center rounded-l-lg"
      ></div>

      <div
        class="w-2/3 px-4 md:px-8 lg:px-12 xl:px-16 flex flex-col justify-center"
      >
        <div class="text-center mb-4 md:mb-6">
          <h1 class="text-2xl md:text-3xl lg:text-4xl">Welcome to MEPET!</h1>
          <h3 class="text-lg md:text-xl lg:text-2xl pt-2 md:pt-3 text-pink-600">
            {{ isEditMode ? "update your account" : "create your account" }}
          </h3>
        </div>

        <div class="flex justify-center items-center mb-6 md:mb-8">
          <div class="flex items-center space-x-2">
            <div
              :class="`w-6 h-6 md:w-8 md:h-8 rounded-full ${
                step === 1
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center cursor-pointer hover:bg-pink-400 transition-colors text-sm md:text-base`"
              @click="step = 1"
            >
              1
            </div>
            <div class="w-10 md:w-12 h-1 bg-gray-300"></div>
            <div
              :class="`w-6 h-6 md:w-8 md:h-8 rounded-full ${
                step === 2
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center cursor-pointer hover:bg-pink-400 transition-colors text-sm md:text-base`"
              @click="step = 2"
            >
              2
            </div>
            <div class="w-10 md:w-12 h-1 bg-gray-300"></div>
            <div
              :class="`w-6 h-6 md:w-8 md:h-8 rounded-full ${
                step === 3
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-300 text-gray-600'
              } flex items-center justify-center cursor-pointer hover:bg-pink-400 transition-colors text-sm md:text-base`"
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
            class="absolute -top-10 right-0 w-16 h-8 rounded-lg text-sm text-gray-600 bg-gray-300 duration-200 ease-in hover:cursor-pointer hover:bg-red-500 hover:text-white hover:font-medium"
          >
            Clear
          </button>
        </div>

        <!-- Form1 -->
        <form
          v-if="step === 1"
          class="text-sm md:text-base space-y-3 md:space-y-4"
        >
          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">First Name</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="firstname"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-pink-200"
              />
              <span v-if="errors.firstname" class="text-red-500 text-xs mt-1">{{
                errors.firstname
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">Last Name</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="lastname"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-pink-200"
              />
              <span v-if="errors.lastname" class="text-red-500 text-xs mt-1">{{
                errors.lastname
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">Nickname</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="nickname"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-pink-200"
              />
              <span v-if="errors.nickname" class="text-red-500 text-xs mt-1">{{
                errors.nickname
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">Date of Birth</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="dob"
                type="date"
                data-date=""
                data-date-format="DD/MMMM/YYYY"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-pink-200"
              />
              <span v-if="errors.dob" class="text-red-500 text-xs mt-1">{{
                errors.dob
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">Career</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="career"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-pink-200"
              />
              <span v-if="errors.career" class="text-red-500 text-xs mt-1">{{
                errors.career
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">Gender</label>
            <div class="flex-1">
              <div class="flex space-x-6">
                <label class="flex items-center space-x-1">
                  <input
                    v-model="gender"
                    type="radio"
                    value="Male"
                    class="form-radio w-4 h-4"
                  />
                  <span class="ml-1 text-sm">Male</span>
                </label>
                <label class="flex items-center space-x-1">
                  <input
                    v-model="gender"
                    type="radio"
                    value="Female"
                    class="form-radio w-4 h-4"
                  />
                  <span class="ml-1 text-sm">Female</span>
                </label>
              </div>
              <span v-if="errors.gender" class="text-red-500 text-xs mt-1">{{
                errors.gender
              }}</span>
            </div>
          </div>
          <button
            @click.prevent="nextStep"
            :class="`mt-3 w-full py-2 rounded-full duration-200 ease-in hover:cursor-pointer bg-[#ec81ac] text-white hover:bg-pink-500 hover:text-black`"
          >
            Next
          </button>
        </form>

        <!-- Form2 -->
        <div class="relative">
          <button
            v-if="step === 2"
            @click.prevent="clearSecondStepForm"
            class="absolute -top-10 right-0 w-16 h-8 rounded-lg text-sm text-gray-600 bg-gray-300 duration-200 ease-in hover:cursor-pointer hover:bg-red-500 hover:text-white hover:font-medium"
          >
            Clear
          </button>
        </div>
        <form
          v-if="step === 2"
          class="text-sm md:text-base space-y-3 md:space-y-4"
        >
          <div class="flex items-center space-x-3">
            <label class="w-40 block text-gray-600">Street</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="street"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.street" class="text-red-500 text-sm mt-1">{{
                errors.street
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">City</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="city"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.city" class="text-red-500 text-sm mt-1">{{
                errors.city
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">State</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="state"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.state" class="text-red-500 text-sm mt-1">{{
                errors.state
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Country</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="country"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.country" class="text-red-500 text-sm mt-1">{{
                errors.country
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Post Code</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="postCode"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.postCode" class="text-red-500 text-sm mt-1">{{
                errors.postCode
              }}</span>
            </div>
          </div>

          <div class="mt-4 flex justify-between">
            <button
              @click.prevent="prevStep"
              class="bg-orange-400 text-white px-3 py-1 rounded text-sm duration-200 ease-in hover:cursor-pointer hover:bg-orange-500 hover:text-black"
            >
              Back
            </button>
            <button
              @click.prevent="nextStep"
              class="bg-[#ec81ac] text-white px-3 py-1 rounded text-sm duration-200 ease-in hover:cursor-pointer hover:bg-pink-500 hover:text-black"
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
            class="absolute -top-10 right-0 w-16 h-8 rounded-lg text-sm text-gray-600 bg-gray-300 duration-200 ease-in hover:cursor-pointer hover:bg-red-500 hover:text-white hover:font-medium"
          >
            Clear
          </button>
        </div>
        <form
          v-if="step === 3"
          class="text-sm md:text-base space-y-3 md:space-y-4"
        >
          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Username</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="username"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.username" class="text-red-500 text-sm mt-1">{{
                errors.username
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Password</label>
            <div class="flex-1 flex flex-col">
              <div class="relative flex-1">
                <input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  class="bg-pink-100 focus:bg-white w-full px-3 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
                />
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
              <span v-if="errors.password" class="text-red-500 text-sm mt-1">{{
                errors.password
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Confirm Password</label>
            <div class="flex-1 flex flex-col">
              <div class="relative w-full">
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
              <span
                v-if="errors.confirmPassword"
                class="text-red-500 text-sm mt-1"
                >{{ errors.confirmPassword }}</span
              >
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Email</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="email"
                type="email"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.email" class="text-red-500 text-sm mt-1">{{
                errors.email
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-40 block text-gray-600">Telephone</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="telephone"
                type="tel"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.telephone" class="text-red-500 text-sm mt-1">{{
                errors.telephone
              }}</span>
            </div>
          </div>

          <div class="mt-4 flex justify-between">
            <button
              @click.prevent="prevStep"
              class="bg-orange-400 text-white px-3 py-1 rounded text-sm duration-200 ease-in hover:cursor-pointer hover:bg-orange-500 hover:text-black"
            >
              Back
            </button>
            <button
              v-if="!isEditMode"
              @click.prevent="saveUser"
              class="bg-[#ec81ac] text-white px-3 py-1 rounded text-sm duration-200 ease-in hover:cursor-pointer hover:bg-pink-500 hover:text-black"
            >
              Save
            </button>
            <button
              v-else
              @click.prevent="updateUser"
              class="bg-[#ec81ac] text-white px-3 py-1 rounded text-sm duration-200 ease-in hover:cursor-pointer hover:bg-pink-500 hover:text-black"
            >
              Update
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
