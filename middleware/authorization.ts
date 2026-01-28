// middleware/hasPermission.ts
import { useAuthStore } from "@/stores/authStore";

export default function hasPermission(...requiredPermissions: string[]) {
    const authStore = useAuthStore();

    if (!authStore.isAuth) {
        return navigateTo({ path: "/auth/login", replace: true });
    }

    const hasRequiredPermission = requiredPermissions.some((permission) =>
        authStore.hasPermission(permission),
    );

    if (!hasRequiredPermission) {
        return navigateTo({ path: "/", replace: true });
    }

    return;
}
