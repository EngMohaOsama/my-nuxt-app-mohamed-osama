<template>
  <v-container fluid class="py-10">
    <v-card class="mb-6" elevation="2">
      <v-card-text class="d-flex align-center ga-4">
        <v-avatar size="72">
          <v-img v-if="user?.avatar" :src="user.avatar" />
          <v-icon v-else size="48">mdi-account-circle</v-icon>
        </v-avatar>

        <div>
          <h2 class="text-h6 mb-1">Welcome back, {{ user?.name }}</h2>
          <p class="text-caption">
            Last login:
            {{ new Date(user?.lastLoginAt ?? "").toLocaleString() }}
          </p>

          <v-chip v-if="user?.isVerified" size="small" color="success"> Verified </v-chip>
        </div>
      </v-card-text>
    </v-card>

    <!-- Info Grid -->
    <v-row>
      <v-col cols="12" md="6">
        <v-card elevation="1">
          <v-card-title>User Info</v-card-title>
          <v-card-text>
            <v-list density="compact">
              <v-list-item title="Username" :subtitle="user?.username" />
              <v-list-item title="Email" :subtitle="user?.email" />
              <v-list-item title="Phone" :subtitle="user?.phone" />
              <v-list-item title="Rank" :subtitle="user?.rank" />
            </v-list>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Actions -->
      <v-col cols="12" md="6">
        <v-card elevation="1">
          <v-card-title>Quick Actions</v-card-title>
          <v-card-text class="d-flex flex-column ga-3">
            <v-btn v-if="canAccessDashboard" color="primary" block to="/dashboard/">
              Go to Dashboard
            </v-btn>

            <v-btn v-if="canManageUsers" color="secondary" block to="/user/"> Manage Users </v-btn>

            <v-btn variant="outlined" block @click="authStore.logoutAndRedirect()"> Logout </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { permissions } from "@/constants/permissions";
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();

const user = computed(() => authStore.user);

const canAccessDashboard = computed(() => authStore.hasPermission(permissions.DASHBOARD.READ_ANY));

const canManageUsers = computed(() => authStore.hasPermission(permissions.WEB_USER.READ_ANY));
</script>
