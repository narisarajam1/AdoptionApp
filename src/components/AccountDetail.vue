<script setup>
import Header from './Header.vue';
</script>

<template>
    <div class="account-detail w-full mx-auto bg-pink-100 shadow-lg rounded-lg  p-8 flex flex-col items-center">
        <Header />
        <div class="w-full max-w-4xl bg-white p-8 rounded-lg shadow-md">
            <h1 class="text-5xl font-extrabold text-center text-gray-800 mb-8">
                User Profile
            </h1>

            <div class="space-y-6">
                <div class="bg-gray-50 grid grid-cols-2 gap-6 p-6 rounded-lg shadow-sm">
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

        
            <div v-show="user.address" class="mt-8 space-y-6 bg-gray-50 p-6 rounded-lg shadow-sm">
                <h3 class="text-3xl font-semibold text-pink-600 mb-4">Address</h3>
                <div class="grid grid-cols-2 gap-6">
                    <div class="font-semibold text-pink-500">Street:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.street }}</div>

                    <div class="font-semibold text-pink-500">City:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.city }}</div>

                    <div class="font-semibold text-pink-500">State:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.state }}</div>

                    <div class="font-semibold text-pink-500">Zipcode:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.zipcode }}</div>

                    <div class="font-semibold text-pink-500">Country:</div>
                    <div class="text-gray-900 text-lg font-medium">{{ user.address.country }}</div>
                </div>
            </div>

            <div class="mt-10 flex justify-center space-x-4 border-t border-pink-200 pt-6">
                <button class="bg-pink-400 hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-lg shadow">
                    Edit
                </button>
                <button class="bg-white hover:bg-pink-200 text-pink-600 font-semibold py-2 px-6 rounded-lg border border-pink-400 shadow">
                    Update
                </button>
                <button class="bg-red-400 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg shadow">
                    Delete
                </button>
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
