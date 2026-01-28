<template>
  <v-app-bar
    color="transparent"
    :absolute="true"
    app
    flat
    density="comfortable"
    class="text-primary px-2"
  >
    <v-app-bar-nav-icon
      v-if="authStore.isAuth"
      variant="text"
      class="ml-2"
      density="compact"
      @click="toggleDrawer"
    />

    <template #append>
      <UserMenu v-if="authStore.isAuth" />
    </template>
  </v-app-bar>
</template>

<script setup lang="ts">
// Components
import UserMenu from "@/components/global/menu.vue";

// Stores
import { useAuthStore } from "@/stores/authStore";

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

// Methods
const toggleDrawer = () => {
  emit("update:drawer", !props.drawer);
};
</script>

<style scoped>
.text-nav {
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0em !important;
}

.app-bar-logo {
  max-width: 45px;
  margin: 0px 30px;
}

/* :deep(*) {
  font-family: "SpaceMission", serif !important;
} */
</style>
