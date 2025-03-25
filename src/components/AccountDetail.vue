<script setup>
import Header from './Header.vue';
</script>

<template>
    <div class="account-detail w-full mx-auto bg-pink-100 shadow-lg rounded-lg">
        <Header />
        <div class="">
            <!-- Title Section with shadow effect -->
            <h1 class="text-4xl font-extrabold text-center text-white mb-8 text-shadow-md">
                User Profile
            </h1>

            <!-- Information Section -->
            <div class="space-y-6">
                <div class="max-w-2/4 bg-white grid grid-cols-2 gap-6">
                    <div class="font-semibold text-pink-600">First Name:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.firstName }}</div>

                    <div class="font-semibold text-pink-600">Last Name:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.lastName }}</div>

                    <div class="font-semibold text-pink-600">Nickname:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.nickname }}</div>

                    <div class="font-semibold text-pink-600">Age:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.age }}</div>

                    <div class="font-semibold text-pink-600">Career:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.career }}</div>

                    <div class="font-semibold text-pink-600">Gender:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.gender }}</div>

                    <div class="font-semibold text-pink-600">Birthday:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.birthday }}</div>

                    <div class="font-semibold text-pink-600">Phone:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.phone }}</div>

                    <div class="font-semibold text-pink-600">Email:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.email }}</div>
                </div>
            </div>

            <!-- Address Section -->
            <div v-show="user.address" class=" max-w-2/4 mt-8 space-y-6 bg-white p-6 rounded-lg shadow-md">
                <h3 class="text-3xl font-semibold text-blue-600 mb-4">Address</h3>
                <div class="grid grid-cols-2 gap-6">
                    <div class="font-semibold text-blue-500">Street:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.street }}</div>

                    <div class="font-semibold text-blue-500">City:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.city }}</div>

                    <div class="font-semibold text-blue-500">State:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.state }}</div>

                    <div class="font-semibold text-blue-500">Zipcode:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.zipcode }}</div>

                    <div class="font-semibold text-blue-500">Country:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.country }}</div>
                </div>
            </div>

        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            user: {
                firstName: "John",
                lastName: "Doe",
                nickname: "Johnny",
                age: 34,
                career: "Software Engineer",
                gender: "Male",
                birthday: "1990-03-25",
                phone: "123-456-7890",
                email: "john.doe@example.com",
                address: {
                    street: "123 Main St",
                    city: "Bangkok",
                    state: "Bangkok",
                    zipcode: "10100",
                    country: "Thailand"
                }
            }
        };
    }
};
</script>

<style scoped>
.text-shadow-md {
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}
</style>
