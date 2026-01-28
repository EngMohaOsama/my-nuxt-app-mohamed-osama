<template>
  <v-navigation-drawer
    v-model="localDrawer"
    border="0"
    temporary
    class="text-backgroundBlack"
    role="navigation"
    aria-label="Main menu"
  >
    <v-list nav class="px-6" role="menu" aria-label="Navigation items">
      <p class="text-container drawer-title py-5 font-spacemission" role="heading" aria-level="2">
        Main Menu
      </p>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_USER.READ_ANY)"
        exact
        class="text-container"
        role="menuitem"
        aria-label="User Information"
      >
        <p class="font-spacemission">User Info</p>
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_USER.READ_ANY)"
        exact
        class="text-container"
        role="menuitem"
        aria-label="Activations"
      >
        <p class="font-spacemission">Activations</p>
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_USER.READ_ANY)"
        exact
        class="font-spacemission text-container"
        role="menuitem"
        aria-label="Giveaways"
      >
        <p class="font-spacemission">Giveaways</p>
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_USER.READ_ANY)"
        exact
        class="font-poppins-light text-container"
        role="menuitem"
        aria-label="Quests"
      >
        Quests
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_BOOTH_ADMIN.READ_ANY)"
        exact
        class="font-poppins-light text-container"
        role="menuitem"
        aria-label="Booth Admin"
      >
        Booth Admin
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_TRIVIA.READ_ANY)"
        exact
        class="font-poppins-light text-container"
        role="menuitem"
        aria-label="Trivia Admin"
      >
        Trivia Admin
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_SUPER_TRIVIA.READ_ANY)"
        exact
        class="font-poppins-light text-container"
        role="menuitem"
        aria-label="Super Trivia Admin"
      >
        Super Trivia Admin
      </v-list-item>

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_SCAN_ADMIN.READ_ANY)"
        exact
        class="font-poppins-light text-container"
        prepend-icon="mdi-qrcode-scan"
        title="Entry Scan"
        role="menuitem"
        aria-label="Entry Scan"
      />

      <v-list-item
        v-if="authStore.hasPermission(permissions.WEB_SCAN_ADMIN.READ_ANY)"
        exact
        class="font-poppins-light text-container"
        prepend-icon="mdi-clipboard-text-multiple-outline"
        title="Food Scan"
        role="menuitem"
        aria-label="Food Scan"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import { permissions } from "@/constants/permissions";
import { useAuthStore } from "@/stores/authStore";
import { ref, watch } from "vue";

// Props
const props = defineProps({
  drawer: {
    type: Boolean,
    required: true,
  },
});

// Emits
const emit = defineEmits(["update:drawer"]);

// Stores
const authStore = useAuthStore();

// Local state
const localDrawer = ref(props.drawer);

// Watchers
watch(
  () => props.drawer,
  (val) => {
    localDrawer.value = val;
  },
);

watch(localDrawer, (val) => {
  emit("update:drawer", val);
});
</script>

<style scoped>
.mini-list .v-list-item {
  /* min-height: 32px !important; */
  padding-top: 4px !important;
  padding-right: 8px !important;
  padding-bottom: 4px !important;
  padding-left: 8px !important;
}

/* .font-spacemission {
  font-family: "SpaceMission", serif !important;
} */
</style>
