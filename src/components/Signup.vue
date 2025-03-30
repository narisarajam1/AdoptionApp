<script setup>
import { ref, reactive, computed} from "vue";
import { useRouter } from "vue-router";
import { createData } from "@/libs/api";
import { hashPassword } from "@/libs/app.js";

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

// Check if form fields are valid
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
    return (
      username.value.trim() !== "" &&
      password.value.trim() !== "" &&
      confirmPassword.value.trim() !== "" &&
      telephone.value.trim() !== "" &&
      email.value.trim() !== "" &&
      password.value === confirmPassword.value
    );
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

  if (password.value.trim() === "") {
    errors.password = "Password is required";
    valid = false;
  } else if (password.value.length < 8) {
    errors.password = "Password must be at least 8 characters long";
    valid = false;
  }

  if (confirmPassword.value.trim() === "") {
    errors.confirmPassword = "Please confirm your password";
    valid = false;
  } else if (password.value !== confirmPassword.value) {
    errors.confirmPassword = "Passwords do not match";
    valid = false;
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
    if (errors.firstname || errors.lastname || errors.nickname || errors.dob || errors.career || errors.gender) {
      step.value = 1;
      return;
    } else if (errors.street || errors.city || errors.state || errors.country || errors.postCode) {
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
            <div class="flex-1 flex flex-col">
              <input
                v-model="firstname"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.firstname" class="text-red-500 text-sm mt-1">{{
                errors.firstname
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Last Name</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="lastname"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.lastname" class="text-red-500 text-sm mt-1">{{
                errors.lastname
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Nickname</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="nickname"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.nickname" class="text-red-500 text-sm mt-1">{{
                errors.nickname
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Date of Birth</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="dob"
                type="date"
                data-date=""
                data-date-format="DD/MMMM/YYYY"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
                placeholder="DD/MM/YYYY"
              />
              <span v-if="errors.dob" class="text-red-500 text-sm mt-1">{{
                errors.dob
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Career</label>
            <div class="flex-1 flex flex-col">
              <input
                v-model="career"
                type="text"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.career" class="text-red-500 text-sm mt-1">{{
                errors.career
              }}</span>
            </div>
          </div>

          <div class="flex items-center space-x-4">
            <label class="w-45 block text-gray-600">Gender</label>
            <div class="flex-1">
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
              <span v-if="errors.gender" class="text-red-500 text-sm mt-1">{{
                errors.gender
              }}</span>
            </div>
          </div>

          <button
            @click.prevent="nextStep"
            :class="`mt-4 w-full py-2 rounded-full duration-200 ease-in hover:cursor-pointer bg-[#ec81ac] text-white hover:bg-pink-500 hover:text-black`"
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
                type="number"
                class="bg-pink-100 focus:bg-white w-full px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
              <span v-if="errors.postCode" class="text-red-500 text-sm mt-1">{{
                errors.postCode
              }}</span>
            </div>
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
              class="bg-[#ec81ac] text-white px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer hover:bg-pink-500 hover:text-black"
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
              <div class="relative w-full">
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
                  <!-- SVG code remains the same -->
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
                  <!-- SVG code remains the same -->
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

          <div class="mt-6 flex justify-between">
            <button
              @click.prevent="prevStep"
              class="bg-orange-400 text-white px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer hover:bg-orange-500 hover:text-black"
            >
              Back
            </button>
            <button
              @click.prevent="saveUser"
              class="bg-[#ec81ac] text-white px-4 py-2 rounded duration-200 ease-in hover:cursor-pointer hover:bg-pink-500 hover:text-black"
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
