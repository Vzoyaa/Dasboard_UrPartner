<template>
  <section class="space-y-6">
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-6">User Partner</h1>

      <div class="overflow-x-auto bg-white rounded-lg shadow">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">Name</th>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">Email</th>
              <th class="px-6 py-3 text-left text-sm font-medium text-gray-500">Role</th>
              <th class="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in users"
              :key="user.email"
              class="border-b hover:bg-gray-50"
            >
              <td class="px-6 py-4">{{ user.name }}</td>
              <td class="px-6 py-4">{{ user.email }}</td>
              <td class="px-6 py-4">{{ user.role }}</td>
              <td class="px-6 py-4 text-right">
                <button
                  @click="editUser(user)"
                  class="text-gray-500 hover:text-blue-500"
                >
                  <!-- Heroicons Pencil -->
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                    viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M16.862 4.487a2.25 2.25 0 013.182 3.182L7.5 
                      20.313l-4.5 1.125 1.125-4.5 12.737-12.451z" />
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Edit -->
    <div v-if="showModal" class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div class="bg-white p-6 rounded-lg w-96 shadow-lg">
        <h2 class="text-lg font-bold mb-4">Edit User</h2>

        <label class="block mb-2 text-sm font-medium">Name</label>
        <input v-model="selectedUser.name" type="text" class="w-full border rounded p-2 mb-3" />

        <label class="block mb-2 text-sm font-medium">Email</label>
        <input v-model="selectedUser.email" type="email" class="w-full border rounded p-2 mb-3" />

        <label class="block mb-2 text-sm font-medium">Role</label>
        <select v-model="selectedUser.role" class="w-full border rounded p-2 mb-4">
          <option>Admin</option>
          <option>Partner</option>
          <option>client</option>
        </select>

        <div class="flex justify-end space-x-2">
          <button @click="showModal = false" class="px-4 py-2 border rounded">Cancel</button>
          <button @click="saveUser" class="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "UserPartner",
  data() {
    return {
      users: [
        { name: "Budi Santoso", email: "budi@example.com", role: "Admin" },
        { name: "Siti Aminah", email: "siti@example.com", role: "Partner" }
      ],
      showModal: false,
      selectedUser: {}
    };
  },
  methods: {
    editUser(user) {
      this.selectedUser = { ...user }; // clone supaya tidak langsung berubah
      this.showModal = true;
    },
    saveUser() {
      const index = this.users.findIndex(u => u.email === this.selectedUser.email);
      if (index !== -1) {
        this.users.splice(index, 1, { ...this.selectedUser });
      }
      this.showModal = false;
    }
  }
};
</script>
