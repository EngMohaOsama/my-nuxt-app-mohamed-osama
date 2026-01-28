<template>
  <v-app-bar color="transparent" app flat density="comfortable" class="text-primary px-2">
    <!-- Spacer -->
    <v-spacer />

    <!-- Authentication Buttons -->
    <v-row dense align="center" justify="end">
      <v-col cols="auto">
        <v-btn variant="text" to="/auth/login" density="comfortable"> LOGIN </v-btn>
      </v-col>

      <v-col cols="auto">
        <v-btn variant="text" to="/auth/register" density="comfortable"> REGISTER </v-btn>
      </v-col>
    </v-row>
  </v-app-bar>
</template>

<script setup lang="ts"></script>

<style scoped>
.app-bar-logo {
  max-width: 45px;
  margin: 0px 20px;
}
</style>
