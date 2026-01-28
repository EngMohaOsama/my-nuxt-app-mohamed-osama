import { useAuthStore } from "@/stores/authStore";

export default async function isAuthenticated() {
    const authStore = useAuthStore();

    if (!authStore.isAuth) {
        await authStore.authenticate();
    }

    if (!authStore.isAuth) {
        return navigateTo({
            path: "/auth/login",
            replace: true,
            query: { redirect: useRoute().fullPath },
        });
    }
}
