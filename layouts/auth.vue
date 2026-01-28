<template>
  <v-app v-if="isClient">
    <AuthNavBar />

    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";

const isClient = ref(false);

onMounted(() => {
  isClient.value = true;
});
</script>
