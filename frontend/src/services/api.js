
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve();
        }
    });

    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        if (!originalRequest || error.response?.status !== 401) {
            return Promise.reject(error);
        }

        const authEndpoints = [
            "/users/login",
            "/users/register",
            "/users/refresh",
            "/users/logout"
        ];

        const isAuthEndpoint = authEndpoints.some((endpoint) =>
            originalRequest.url?.includes(endpoint)
        );

        if (isAuthEndpoint || originalRequest._retry) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            })
                .then(() => api(originalRequest))
                .catch((refreshError) => Promise.reject(refreshError));
        }

        isRefreshing = true;

        try {
            await api.post("/users/refresh");

            processQueue(null);

            return api(originalRequest);

        } catch (refreshError) {
            processQueue(refreshError);

            return Promise.reject(refreshError);

        } finally {
            isRefreshing = false;
        }
    }
);

export default api;

