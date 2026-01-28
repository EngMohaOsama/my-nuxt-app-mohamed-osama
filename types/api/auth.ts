export interface LoginPayload {
    identifier: string;
    password: string;
}

export interface VerifyEmailData {
    email: string;
    otp: string;
}

export interface LoginResponseData {
    user: User;
    accessToken: string;
    refreshToken: string;
}

export interface RegisterPayload {
    email: string;
    password: string;
    username: string;
    password_confirmation?: string;
    name: string;
    phone: string;
    avatar?: string;
}

export type AuthStoreState = {
    userEmail: string | null;
    isAuth: boolean;
    LOGGED_OUT: boolean;
    user: {
        id?: number;
        uuid?: number;
        email?: string;
        username?: string;
        avatar?: string;
        roleId?: number;
    };
    accessToken: string | null;
    refreshToken: string | null;
};

export interface ResetPasswordData {
    password: string;
    // password_confirmation: string;
    otp: string;
    email: string;
}

export interface ChangePassword {
    password: string;
    newPassword: string;
    newPasswordConfirmation: string;
}

export interface TokenData {
    accessToken: string;
    refreshToken: string;
}

export interface User {
    id: number;
    roleId: number;
    uuid: number;
    username: string;
    email: string;
    phone: string;
    password?: string;
    name: string;
    avatar: string;
    qrImage: string;
    isVerified: boolean;
    isBlocked: boolean;
    tokenVersion: number;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
    permissions?: string[];
    rank?: number | string;
}
