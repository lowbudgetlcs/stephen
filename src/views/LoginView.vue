<template>
    <div class="login-wrapper">
        <div class="login-card">
            <div class="login-header">
                <h1>Stephen</h1>
                <p>Sign in to continue</p>
            </div>

            <form @submit.prevent="handleLogin" class="login-form">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input
                        id="username"
                        v-model="username"
                        type="text"
                        autocomplete="username"
                        placeholder="Enter your username"
                        required
                    />
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <input
                        id="password"
                        v-model="password"
                        type="password"
                        autocomplete="current-password"
                        placeholder="Enter your password"
                        required
                    />
                </div>

                <p v-if="error" class="error" role="alert">{{ error }}</p>

                <button type="submit" class="login-btn" :disabled="loading">
                    {{ loading ? "Signing in…" : "Sign In" }}
                </button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { authApi } from "../api";
import { authErrorMessage, useAuth } from "../composables/useAuth";

const router = useRouter();
const { loadUser } = useAuth();

const username = ref("");
const password = ref("");
const loading = ref(false);
const error = ref("");

async function handleLogin() {
    loading.value = true;
    error.value = "";

    try {
        await authApi.login({
            username: username.value,
            password: password.value,
        });
        await loadUser();
        router.push("/events");
    } catch (e: any) {
        error.value = e?.response
            ? authErrorMessage(e)
            : "Server unreachable";
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped src="../assets/auth-form.css"></style>
