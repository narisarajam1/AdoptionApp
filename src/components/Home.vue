<script setup>
import Header from "./Header.vue";
const species = ["Cat", "Dog", "Snake", "Rabbit", "Bird", "Rat"];
</script>

<template>
  <div class="home-container font-mono h-[10000px]">
    <header>
      <Header />
    </header>
    <main>
      <div class="video w-full h-[600px] border-b"></div>
      <div class="content-container">
        <div class="content-container-right w-full h-full">
          <div class="content-right"></div>
        </div>
        <div class="content-container-left w-80 h-full m-4 border">
          <div class="box-left border m-2">
            <h1 class="w-fit mx-auto text-2xl">Breed</h1>
            <div class="box-content space-y-4">
              <div
                v-for="(specie, index) in species"
                :key="index"
                :id="`species-${specie}`"
                class="flex border-b"
              >
                <img src="" alt="icon-pet" />
                <p>
                  {{ specie }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped></style>
