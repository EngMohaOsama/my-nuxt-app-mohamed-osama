import { useAuthStore } from "@/stores/authStore";

export default defineNuxtPlugin(async () => {
    const authStore = useAuthStore();

    if (!authStore.isAuth) {
        await authStore.authenticate();
    }
});
