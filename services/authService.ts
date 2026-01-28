// services/authService.ts
import type { AxiosResponse } from "axios";
import { useApi } from "~/composables/useApi";
import type {
    ApiResponse,
    ChangePassword,
    LoginPayload,
    LoginResponseData,
    RegisterPayload,
    ResetPasswordData,
    TokenData,
    User,
    VerifyEmailData,
} from "~/types/api";

export const authService = {
    register(data: RegisterPayload): Promise<AxiosResponse<ApiResponse<User>>> {
        const api = useApi();
        return api.post("/auth/register", data);
    },

    verifyEmail(data: VerifyEmailData): Promise<AxiosResponse<ApiResponse<LoginResponseData>>> {
        const api = useApi();
        return api.post("/auth/register/confirm", data);
    },

    resendVerification(data: { email: string }): Promise<AxiosResponse<ApiResponse<null>>> {
        const api = useApi();
        return api.post("/auth/register/send-otp", data);
    },

    login(data: LoginPayload): Promise<AxiosResponse<ApiResponse<LoginResponseData>>> {
        const api = useApi();
        return api.post("/auth/login", data);
    },

    refreshToken(refreshToken: string): Promise<AxiosResponse<ApiResponse<TokenData>>> {
        const api = useApi();
        return api.post("/auth/refresh-token", { refreshToken });
    },

    logout(refreshToken: string | null): Promise<AxiosResponse<ApiResponse<null>>> {
        const api = useApi();
        return api.delete("/auth/logout", { data: { refreshToken } });
    },

    recoverPassword(email: string): Promise<AxiosResponse> {
        const api = useApi();
        return api.post("/auth/password-reset", { email });
    },

    resetPassword(data: ResetPasswordData): Promise<AxiosResponse> {
        const api = useApi();
        return api.post("/auth/password-reset/confirm", data);
    },

    changePassword(data: ChangePassword): Promise<AxiosResponse> {
        const api = useApi();
        return api.post("/auth/change-password", data);
    },
};
