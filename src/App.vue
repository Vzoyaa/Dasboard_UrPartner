<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />

    <main class="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
      <router-view />
    </main>

    <footer class="text-center text-xs text-gray-400 py-6">
      © {{ new Date().getFullYear() }} UrPartner ID
    </footer>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>
