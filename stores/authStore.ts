import { defineStore } from "pinia";
import { authService, meService } from "~/services/index";

import type { ErrorResponse, User } from "~/types/api";

export const useAuthStore = defineStore("auth", {
    state: () => ({
        isAuth: false,
        userPermissions: [] as string[],

        user: {} as User | undefined,
        accessToken: useCookie("access_token").value || null,
        refreshToken: useCookie("refresh_token").value || null,
    }),

    getters: {
        hasPermission: (state) => {
            return (permission: string) => {
                const userPermissions = state.user?.permissions || [];
                return userPermissions.includes(permission);
            };
        },
    },

    actions: {
        async login(identifier: string, password: string) {
            try {
                const response = await authService.login({ identifier, password });
                const data = response.data.data;
                const { user, accessToken, refreshToken } = data;

                this.user = user;
                this.isAuth = true;

                this.setToken(accessToken, refreshToken);

                await this.authenticate();
                navigateTo({ path: "/", replace: true });
            } catch (e) {
                throw e as ErrorResponse;
            }
        },

        async logout(): Promise<void> {
            try {
                await authService.logout(this.refreshToken);
            } finally {
                this.isAuth = false;
                this.user = undefined;

                this.clearTokens();
            }
        },

        async logoutAndRedirect() {
            try {
                await this.logout();
            } finally {
                navigateTo({ path: "/auth/login", replace: true });
            }
        },

        async authenticate(): Promise<void> {
            if (!this.accessToken || !this.refreshToken) {
                this.isAuth = false;
                this.user = undefined;
                return;
            }

            try {
                const response = await meService.fetchProfile();

                this.user = response.data.data;
                this.userPermissions = response.data.data.permissions || [];
                this.isAuth = true;
            } catch {
                this.clearTokens();
                this.isAuth = false;
                this.user = undefined;
            }
        },

        async requestTokenRefresh(oldRefreshToken: string) {
            const response = await authService.refreshToken(oldRefreshToken);

            const { accessToken, refreshToken } = response.data.data;

            // Persist new rotated tokens
            this.setToken(accessToken, refreshToken);

            return { accessToken, refreshToken };
        },

        setToken(accessToken: string, refreshToken: string) {
            this.accessToken = accessToken;
            this.refreshToken = refreshToken;

            useCookie("access_token").value = accessToken;
            useCookie("refresh_token").value = refreshToken;
        },
        // { maxAge: 60 * 5 }
        clearTokens() {
            this.accessToken = null;
            this.refreshToken = null;

            useCookie("access_token").value = null;
            useCookie("refresh_token").value = null;

            this.isAuth = false;
            this.user = undefined;
        },
    },
});
