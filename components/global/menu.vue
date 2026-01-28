<template>
  <v-menu rounded>
    <template #activator="{ props }">
      <v-btn v-bind="props" size="40" icon="" :aria-label="ariaLabel || 'User account menu'">
        <v-avatar>
          <v-img crossorigin="anonymous" alt="User Avatar" src="/public/icons/avatar_0.svg" />
        </v-avatar>
      </v-btn>
    </template>
    <v-card min-width="220px" color="primary" class="bg-nav pa-3 user-menu-card">
      <div class="text-start">
        <v-btn
          v-if="authStore.hasPermission(permissions.DASHBOARD.READ_ANY)"
          to="/dashboard/"
          variant="text"
          rounded
          class="menu-text"
        >
          Dashboard
        </v-btn>
      </div>

      <div class="text-start">
        <v-btn
          v-if="authStore.hasPermission(permissions.DASHBOARD.READ_ANY)"
          to="/user/"
          variant="text"
          rounded
          class="menu-text"
        >
          User View
        </v-btn>
      </div>

      <div class="text-start">
        <v-btn
          v-if="!authStore.hasPermission(permissions.DASHBOARD.READ_ANY)"
          variant="text"
          rounded
          class="menu-text"
          to="/"
        >
          Profile
        </v-btn>
      </div>

      <!-- Logout -->
      <div class="text-start">
        <v-btn variant="text" rounded class="menu-text" @click="authStore.logoutAndRedirect()">
          Logout
        </v-btn>
      </div>
    </v-card>
  </v-menu>
</template>

<script setup lang="ts">
import { permissions } from "@/constants/permissions";

// Store
import { useAuthStore } from "@/stores/authStore";

// Props
defineProps<{
  ariaLabel?: string;
}>();

const authStore = useAuthStore();
</script>

<style scoped>
.user-menu-card {
  clip-path: polygon(0 0, 100% 0, 100% 100%, 7% 100%, 0 79%);
}
</style>
