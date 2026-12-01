import axios from "axios";

let onUnauthorized: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: (() => void) | null) => {
    onUnauthorized = handler;
};

const rawBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");

if (import.meta.env.PROD && !rawBaseUrl) {
    console.warn(
        "VITE_API_BASE_URL is not configured; API requests will target the frontend origin."
    );
}

const api = axios.create({
    baseURL: import.meta.env.PROD ? rawBaseUrl : "",
    withCredentials: true,
});

const AUTH_PUBLIC_PATHS = [
    "/api/auth/me",
    "/api/auth/login",
    "/api/auth/register",
    "/api/auth/verify-email",
    "/api/auth/resend-otp",
    "/api/auth/forgot-password",
    "/api/auth/reset-password",
];

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;
        const requestUrl: string = error?.config?.url || "";
        const isPublicAuthRequest = AUTH_PUBLIC_PATHS.some((path) =>
            requestUrl.includes(path)
        );

        if (status === 401 && !isPublicAuthRequest && onUnauthorized) {
            onUnauthorized();
        }

        return Promise.reject(error);
    }
);

export default api;
