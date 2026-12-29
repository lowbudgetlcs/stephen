<template>
    <div class="login-wrapper">
        <div class="login-card">
            <div class="login-header">
                <h1>Change Password</h1>
                <p>Your other devices will be signed out</p>
            </div>

            <form @submit.prevent="changePassword" class="login-form">
                <!-- Tells password managers which account to update -->
                <input
                    type="text"
                    autocomplete="username"
                    :value="user?.username"
                    hidden
                    readonly
                />

                <div class="form-group">
                    <label for="current-password">Current password</label>
                    <input
                        id="current-password"
                        v-model="currentPassword"
                        type="password"
                        autocomplete="current-password"
                        required
                    />
                </div>

                <!-- No maxlength: browsers would silently cut a pasted password. -->
                <div class="form-group">
                    <label for="new-password">
                        New password (8–128 characters)
                    </label>
                    <input
                        id="new-password"
                        v-model="newPassword"
                        type="password"
                        autocomplete="new-password"
                        minlength="8"
                        required
                    />
                </div>

                <div class="form-group">
                    <label for="confirm-password">Confirm new password</label>
                    <input
                        id="confirm-password"
                        v-model="confirmPassword"
                        type="password"
                        autocomplete="new-password"
                        required
                    />
                </div>

                <p v-if="error" class="error" role="alert">{{ error }}</p>
                <p v-if="changed" class="success" role="status">
                    Password changed.
                </p>

                <button type="submit" class="login-btn" :disabled="loading">
                    {{ loading ? "Saving…" : "Change Password" }}
                </button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { authApi } from "../api";
import { authErrorMessage, useAuth } from "../composables/useAuth";

const { user, loadUser } = useAuth();

const currentPassword = ref("");
const newPassword = ref("");
const confirmPassword = ref("");
const loading = ref(false);
const error = ref("");
const changed = ref(false);

async function changePassword() {
    error.value = "";
    changed.value = false;

    if (newPassword.value !== confirmPassword.value) {
        error.value = "The new passwords don't match.";
        return;
    }

    loading.value = true;
    try {
        await authApi.changePassword({
            currentPassword: currentPassword.value,
            newPassword: newPassword.value,
        });
        changed.value = true;
        currentPassword.value = "";
        newPassword.value = "";
        confirmPassword.value = "";
    } catch (e: any) {
        if (e?.response?.status === 401) {
            // Wrong password or expired session. If expired, this call gets a 401
            // too and the interceptor redirects to login.
            await loadUser().catch(() => {});
            error.value = "Your current password is incorrect.";
        } else {
            error.value = authErrorMessage(e);
        }
    } finally {
        loading.value = false;
    }
}
</script>

<style scoped src="../assets/auth-form.css"></style>
