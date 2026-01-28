import { defineNuxtPlugin } from "#app";
import axios from "axios";
import { useAuthStore } from "~/stores/authStore";

export default defineNuxtPlugin((nuxtApp) => {
    const config = useRuntimeConfig();

    const api = axios.create({
        baseURL: config.public.API_URL,
        timeout: 5000,
    });

    // =============================
    // Refresh Token Queue
    // =============================
    let isRefreshing = false;
    let subscribers: ((token: string) => void)[] = [];

    const onRefreshed = (token: string) => {
        subscribers.forEach((cb) => cb(token));
        subscribers = [];
    };

    const subscribe = (cb: (token: string) => void) => {
        subscribers.push(cb);
    };

    api.interceptors.request.use((request) => {
        const authStore = useAuthStore();
        const token = authStore.accessToken || useCookie("access_token").value;

        if (token) {
            request.headers.Authorization = `Bearer ${token}`;
        }

        return request;
    });

    // =============================
    // Response Interceptor
    // =============================
    api.interceptors.response.use(
        (res) => res,
        async (error) => {
            const authStore = useAuthStore();
            const originalRequest = error.config;

            const status = error.response?.status;
            const isUnauthorized = status === 401;

            if (!isUnauthorized) {
                return Promise.reject(error);
            }

            // Prevent infinite loop
            if (originalRequest._retry) {
                await authStore.logoutAndRedirect();
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            // No refresh token
            if (!authStore.refreshToken) {
                await authStore.logoutAndRedirect();
                return Promise.reject(error);
            }

            // Already refreshing
            if (isRefreshing) {
                return new Promise((resolve) => {
                    subscribe((token: string) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        resolve(api(originalRequest));
                    });
                });
            }

            isRefreshing = true;

            try {
                const { accessToken } = await authStore.requestTokenRefresh(authStore.refreshToken);

                onRefreshed(accessToken);

                originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                await authStore.logoutAndRedirect();
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        },
    );

    nuxtApp.provide("api", api);
});
