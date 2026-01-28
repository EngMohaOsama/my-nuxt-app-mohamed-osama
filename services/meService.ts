import type { AxiosResponse } from "axios";

import type { ApiResponse, User } from "~/types/api";

import { useApi } from "~/composables/useApi";

export const meService = {
    fetchProfile(): Promise<AxiosResponse<ApiResponse<User>>> {
        const api = useApi();
        return api.get("/me");
    },
};
