import { Configuration } from "../dennysClient/configuration";
import axios from "axios";
import router from "../router";
import { useAuth } from "../composables/useAuth";

import {
  AdminAppKeysApi,
  AdminUsersApi,
  AuthApi,
  EventsV1Api,
  EventGroupsV1Api,
  SeriesV1Api,
  TeamsV1Api,
  PlayersV1Api,
  AccountsV1Api,
} from "../dennysClient/api";

const basePath = import.meta.env.VITE_DENNYS_API_URL || "/api";

const config = new Configuration({
  basePath: basePath,
});

// Shared Axios instance with logging
export const axiosInstance = axios.create({
  withCredentials: true,
});

// Logging (dev only)
if (import.meta.env.DEV) {
  axiosInstance.interceptors.request.use((req) => {
    console.log(
      `➡️ ${req.method?.toUpperCase()} ${req.baseURL ?? ""}${req.url}`,
    );
    return req;
  });

  axiosInstance.interceptors.response.use(
    (res) => {
      console.log(`✅ ${res.status}`, res.data);
      return res;
    },
    (err) => {
      console.error(`❌ ${err.response?.status}`, err.response?.data);
      return Promise.reject(err);
    },
  );
}

// A 401 means the session is gone, except from a password change, where it can
// also mean a wrong current password. ChangePasswordView tells the two apart.
axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    if (
      err.response?.status === 401 &&
      !err.config?.url?.endsWith("/auth/password")
    ) {
      const { clearUser } = useAuth();
      clearUser();
      router.push("/login");
    }
    // An admin changed this user's roles: reload them so the page hides what
    // dennys now refuses.
    if (err.response?.status === 403) {
      useAuth()
        .loadUser()
        .catch(() => {});
    }
    return Promise.reject(err);
  },
);

export function getApiErrorMessage(err: unknown, fallback: string): string {
  const e = err as any;
  if (!e?.response) {
    return "Server unreachable";
  }
  return e.response.data?.message ?? fallback;
}

export const authApi = new AuthApi(config, basePath, axiosInstance);
export const adminUserApi = new AdminUsersApi(config, basePath, axiosInstance);
export const adminKeyApi = new AdminAppKeysApi(config, basePath, axiosInstance);
export const eventApi = new EventsV1Api(config, basePath, axiosInstance);
export const eventGroupEventsApi = new EventGroupsV1Api(
  config,
  basePath,
  axiosInstance,
);
export const eventSeriesApi = new SeriesV1Api(config, basePath, axiosInstance);
export const playerApi = new PlayersV1Api(config, basePath, axiosInstance);
export const teamApi = new TeamsV1Api(config, basePath, axiosInstance);
export const accountApi = new AccountsV1Api(config, basePath, axiosInstance);
