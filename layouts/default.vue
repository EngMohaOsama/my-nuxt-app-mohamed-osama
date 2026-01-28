<template>
  <v-app v-if="isClient">
    <NavBar v-model:drawer="drawer" />
    <NavDrawer v-if="authStore.isAuth" v-model:drawer="drawer" />

    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();

const isClient = ref(false);
const drawer = ref(false);

onMounted(() => {
  isClient.value = true;
});
</script>
