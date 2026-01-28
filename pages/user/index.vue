<template>
  <div>user page</div>
</template>

<script setup lang="ts">
import { permissions } from "@/constants/permissions";
import hasPermission from "@/middleware/authorization";

definePageMeta({
  middleware: () => hasPermission(permissions.WEB_USER.READ_ANY),
});
</script>
