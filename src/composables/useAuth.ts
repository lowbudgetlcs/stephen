import { ref } from "vue";
import { authApi } from "../api";
import type { MeDto, Scope } from "../dennysClient/api";

const user = ref<MeDto | null>(null);

export function useAuth() {
  async function loadUser() {
    user.value = (await authApi.me()).data;
  }

  function clearUser() {
    user.value = null;
  }

  function hasScope(scope: Scope) {
    return user.value?.scopes.includes(scope) ?? false;
  }

  return { user, loadUser, clearUser, hasScope };
}

export function authErrorMessage(e: any): string {
  if (e?.response?.status === 429) {
    return "Too many attempts. Wait a minute and try again.";
  }
  return e?.response?.data?.message ?? "Could not reach the server. Try again.";
}
