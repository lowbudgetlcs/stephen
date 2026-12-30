<template>
    <aside class="sidebar">
        <div class="sidebar-header">
            <router-link to="/" class="brand">Stephen</router-link>
        </div>

        <nav class="sidebar-nav">
            <router-link
                v-if="hasScope(Scope.EventsRead)"
                to="/events"
                class="nav-item"
                active-class="active"
            >
                Events
            </router-link>
            <router-link
                v-if="hasScope(Scope.PlayersRead)"
                to="/players"
                class="nav-item"
                active-class="active"
            >
                Players
            </router-link>
            <router-link
                v-if="hasScope(Scope.Admin)"
                to="/admin"
                class="nav-item"
                active-class="active"
            >
                Admin
            </router-link>
        </nav>

        <div class="sidebar-footer">
            <div v-if="user" class="user-info">
                <span class="user-icon">👤</span>
                <span class="user-name">{{ user.username }}</span>
            </div>
            <p v-if="logoutFailed" class="logout-error" role="alert">
                Log out failed. You are still signed in.
            </p>
            <router-link to="/account/password" class="password-link">
                Change Password
            </router-link>
            <button
                class="logout-btn"
                @click="handleLogout"
                :disabled="loggingOut"
            >
                {{ loggingOut ? "Logging out…" : "Log Out" }}
            </button>
        </div>
    </aside>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { authApi } from "../api";
import { useAuth } from "../composables/useAuth";
import { Scope } from "../dennysClient/api";

const router = useRouter();
const { user, clearUser, hasScope } = useAuth();
const loggingOut = ref(false);
const logoutFailed = ref(false);

async function handleLogout() {
    loggingOut.value = true;
    logoutFailed.value = false;
    try {
        await authApi.logout();
        clearUser();
        router.push("/login");
    } catch (e: any) {
        // The cookie is httpOnly, so only dennys can end the session. On a 401 it
        // is already over and the interceptor redirects.
        logoutFailed.value = e?.response?.status !== 401;
    } finally {
        loggingOut.value = false;
    }
}
</script>

<style scoped>
.sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 200px;
    height: 100vh;
    background: #1e293b;
    color: #cbd5e1;
    display: flex;
    flex-direction: column;
}

.sidebar-header {
    padding: 1.25rem 1rem;
    border-bottom: 1px solid #334155;
}

.brand {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
    text-decoration: none;
}

.sidebar-nav {
    display: flex;
    flex-direction: column;
    padding: 0.75rem 0;
    flex: 1;
}

.nav-item {
    padding: 0.65rem 1rem;
    color: #94a3b8;
    text-decoration: none;
    font-size: 0.95rem;
    transition:
        background 0.15s,
        color 0.15s;
}

.nav-item:hover {
    background: #334155;
    color: #f1f5f9;
}

.nav-item.active {
    background: #334155;
    color: #ffffff;
    border-left: 3px solid #3b82f6;
}

.sidebar-footer {
    padding: 1rem;
    border-top: 1px solid #334155;
}

.user-info {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    padding: 0.5rem 0.25rem;
}

.user-icon {
    font-size: 1rem;
}

.user-name {
    color: #f1f5f9;
    font-size: 0.9rem;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.password-link {
    display: block;
    margin-bottom: 0.75rem;
    color: #94a3b8;
    font-size: 0.9rem;
    text-align: center;
}

.password-link:hover {
    color: #f1f5f9;
}

.logout-error {
    margin-bottom: 0.75rem;
    color: #fca5a5;
    font-size: 0.85rem;
}

.logout-btn {
    width: 100%;
    padding: 0.5rem;
    background: transparent;
    color: #94a3b8;
    border: 1px solid #475569;
    border-radius: 6px;
    font-size: 0.9rem;
    cursor: pointer;
    transition:
        background 0.15s,
        color 0.15s;
}

.logout-btn:hover {
    background: #334155;
    color: #f1f5f9;
}

.logout-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media (max-width: 768px) {
    .sidebar {
        position: sticky;
        z-index: 50;
        width: 100%;
        height: auto;
        flex-direction: row;
        align-items: center;
    }

    .sidebar-header,
    .sidebar-footer {
        border: none;
        padding: 0.5rem 0.75rem;
    }

    .sidebar-nav {
        flex-direction: row;
        padding: 0;
        overflow-x: auto;
    }

    .nav-item {
        padding: 0.65rem 0.5rem;
    }

    .nav-item.active {
        border-left: none;
        box-shadow: inset 0 -3px #3b82f6;
    }

    .user-info {
        display: none;
    }

    .sidebar-footer {
        display: flex;
        align-items: center;
        gap: 0.35rem;
    }

    .password-link,
    .logout-error {
        margin-bottom: 0;
        font-size: 0.8rem;
        line-height: 1.2;
    }

    .password-link {
        width: min-content;
    }

    .logout-btn {
        width: auto;
        padding: 0.4rem 0.75rem;
        white-space: nowrap;
    }
}
</style>
