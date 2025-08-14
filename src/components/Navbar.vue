<template>
  <nav class="bg-white shadow px-6 py-4">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <!-- Brand -->
      <router-link to="/" class="flex items-center gap-3">
        <img src="./logo.png" alt="UrPartner Logo" class="h-10 w-10" />
        <span class="text-xl font-bold text-gray-800">UrPartner ID</span>
      </router-link>

      <!-- Nav links -->
      <div class="flex items-center gap-6">
        <router-link to="/" class="text-gray-700 hover:text-gray-900">Dashboard</router-link>
        <router-link to="/user-partner" class="text-gray-700 hover:text-gray-900">User Partner</router-link>
        <router-link to="/client" class="text-gray-700 hover:text-gray-900">Client</router-link>
      </div>
    </div>
  </nav>
</template>
