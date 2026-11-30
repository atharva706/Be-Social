import axios from "axios";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validateEmailFormat = (email: string): boolean => {
    const trimmed = email.trim();
    return trimmed.length > 0 && trimmed.length <= 254 && EMAIL_REGEX.test(trimmed);
};

export interface PasswordCheckResult {
    isValid: boolean;
    minLength: boolean;
    hasUpper: boolean;
    hasLower: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
    firstError?: string;
}

export const checkPasswordStrength = (password: string): PasswordCheckResult => {
    const minLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    let firstError: string | undefined;
    if (!minLength) {
        firstError = "Password must be at least 8 characters long";
    } else if (!hasUpper) {
        firstError = "Password must contain at least one uppercase letter";
    } else if (!hasLower) {
        firstError = "Password must contain at least one lowercase letter";
    } else if (!hasNumber) {
        firstError = "Password must contain at least one number";
    } else if (!hasSpecial) {
        firstError = "Password must contain at least one special character";
    }

    return {
        isValid: minLength && hasUpper && hasLower && hasNumber && hasSpecial,
        minLength,
        hasUpper,
        hasLower,
        hasNumber,
        hasSpecial,
        firstError,
    };
};

export const getApiErrorMessage = (error: unknown, fallback = "Something went wrong"): string => {
    if (axios.isAxiosError(error)) {
        if (!error.response) {
            return "Network error. Please check your connection and try again.";
        }
        const serverMsg = error.response.data?.message;
        if (typeof serverMsg === "string" && serverMsg.trim()) {
            return serverMsg;
        }
    }
    if (error instanceof Error && error.message) {
        return error.message;
    }
    return fallback;
};
