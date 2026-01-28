<template>
  <div class="d-flex justify-center align-center" style="height: 100vh">
    <v-card width="400">
      <v-card-title>Login</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="handleLogin">
          <!-- Email -->
          <v-text-field v-model="email" class="mb-2" label="Email" type="email" required />

          <!-- Password -->
          <v-text-field v-model="password" class="mb-2" label="Password" type="password" required />

          <!-- Error Message -->
          <v-alert v-if="error" type="error" dense outlined class="mb-2">
            {{ error }}
          </v-alert>

          <!-- Submit Button -->
          <v-btn type="submit" color="primary" block> Login </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import { useAuthStore } from "~/stores/authStore";

const authStore = useAuthStore();

definePageMeta({
  layout: "auth",
});

const email = ref("");
const password = ref("");
const error = ref<string | null>(null);

const route = useRoute();

console.log(toRaw(route));
console.log(route.path);
console.log(route.params);
console.log(route.query);

const handleLogin = async () => {
  error.value = null;
  try {
    const response = await authStore.login(email.value, password.value);

    console.log("Login Success:", response);
  } catch (err) {
    console.error(err);
    error.value = "Login failed!";
  }
};
</script>

<style scoped></style>
