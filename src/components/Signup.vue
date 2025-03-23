<script setup>
import { ref } from "vue";
const emit = defineEmits(['close']);
const firstname = ref();
const lastname = ref();
const email = ref();
const username = ref();
const password = ref();
const closeSignup = () => {
    emit('close');
}



</script>

<template>
  <div
    class="fixed top-0 left-0 w-full h-full bg-opacity-50 flex justify-center items-center"
  >
    <div class="bg-white p-8 rounded-lg w-150">
      <div class="flex justify-between items-center mb-6">
        <img
          src=""
          alt="Logo"
          class="w-12 h-12"
        />
        <button
          class="text-gray-600 hover:text-gray-800 focus:outline-none"
          @click="closeSignup"
        >
          X
        </button>
      </div>
      <h2 class="text-2xl font-semibold mb-4 text-center">สมัครสมาชิก</h2>
      <div class="mb-4">
        <label for="username" class="block text-gray-700 text-sm font-bold mb-2"
          >ชื่อผู้ใช้</label
        >
        <input
          type="text"
          id="username"
          v-model="username"
          class="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>
      <div class="mb-4">
        <label for="password" class="block text-gray-700 text-sm font-bold mb-2"
          >รหัสผ่าน</label
        >
        <input
          type="password"
          id="password"
          v-model="password"
          class="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>
      <div class="mb-4">
        <label
          for="confirm-password"
          class="block text-gray-700 text-sm font-bold mb-2"
          >ยืนยันรหัสผ่าน</label
        >
        <input
          type="password"
          id="confirm-password"
          v-model="confirmPassword"
          class="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>
      <div class="mb-4">
        <label
          for="firstname"
          class="block text-gray-700 text-sm font-bold mb-2"
          >ชื่อ</label
        >
        <input
          type="text"
          id="firstname"
          v-model="firstname"
          class="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>
      <div class="mb-4">
        <label for="lastname" class="block text-gray-700 text-sm font-bold mb-2"
          >นามสกุล</label
        >
        <input
          type="text"
          id="lastname"
          v-model="lastname"
          class="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>
      <div class="mb-4">
        <label
          for="blood-type"
          class="block text-gray-700 text-sm font-bold mb-2"
          >เลือด</label
        >
        <input
          type="text"
          id="blood-type"
          v-model="bloodType"
          class="w-full border rounded-md py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        />
      </div>
      <div class="mb-4 flex items-center">
        <input
          type="checkbox"
          id="privacy-policy"
          v-model="acceptPrivacyPolicy"
          class="mr-2"
        />
        <label for="privacy-policy" class="text-sm text-gray-700"
          >ยอมรับ นโยบายความเป็นส่วนตัว (Privacy Policy)</label
        >
      </div>
      <div class="mb-4 flex items-center">
        <input
          type="checkbox"
          id="disclaimer"
          v-model="acceptDisclaimer"
          class="mr-2"
        />
        <label for="disclaimer" class="text-sm text-gray-700"
          >ยอมรับ ข้อสงวนสิทธิ์ (Disclaimer)</label
        >
      </div>
      <button
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full w-full mb-4"
        @click="signup"
      >
        ยืนยันการสมัคร
      </button>
    </div>
  </div>
</template>

<style scoped></style>
