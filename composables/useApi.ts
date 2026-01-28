import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";

export const useApi = (): AxiosInstance => {
    const nuxtApp = useNuxtApp();

    const api = nuxtApp.$api as AxiosInstance;

    if (!api) throw new Error("Axios instance not provided!");
    return api;
};
