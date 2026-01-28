<template>
  <div>
    <h1>dashboard</h1>
  </div>
</template>

<script setup lang="ts">
import { permissions } from "@/constants/permissions";
import hasPermission from "@/middleware/authorization";

definePageMeta({
  middleware: () => hasPermission(permissions.DASHBOARD.READ_ANY),
});
</script>
