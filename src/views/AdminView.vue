<template>
    <div class="admin-page">
        <p v-if="error" class="status error" role="alert">{{ error }}</p>

        <!-- Users -->
        <section class="panel">
            <div class="panel-header">
                <h2>Users</h2>
                <button class="small-btn" @click="openUser()">
                    + New User
                </button>
            </div>
            <div class="panel-body">
                <p class="hint">A user's roles decide their scopes.</p>
                <SkeletonRows v-if="loading" :rows="4" />
                <table v-else-if="users.length">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Roles</th>
                            <th>Scopes</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="u in users" :key="u.id">
                            <td>
                                <strong>{{ u.username }}</strong>
                                <span v-if="u.id === me?.id" class="muted">
                                    (you)</span
                                >
                                <span v-if="!u.isActive" class="badge-off"
                                    >Inactive</span
                                >
                            </td>
                            <td>{{ u.roles.join(", ") }}</td>
                            <td>
                                <span
                                    v-for="s in scopesOf(u)"
                                    :key="s"
                                    class="chip"
                                    >{{ s }}</span
                                >
                                <span v-if="!u.isActive" class="muted"
                                    >None while inactive</span
                                >
                            </td>
                            <td class="row-actions">
                                <!-- Dennys refuses changes to your own roles or status. -->
                                <template v-if="u.id !== me?.id">
                                    <button
                                        class="small-btn"
                                        @click="openUser(u)"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        class="small-btn"
                                        @click="openReset(u)"
                                    >
                                        Reset password
                                    </button>
                                </template>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- App keys -->
        <section class="panel">
            <div class="panel-header">
                <h2>App keys</h2>
                <button class="small-btn" @click="openKey()">+ New Key</button>
            </div>
            <div class="panel-body">
                <p class="hint">
                    Keys let apps such as Todd call Dennys. Each key has its own
                    scopes.
                </p>
                <SkeletonRows v-if="loading" :rows="4" />
                <table v-else-if="keys.length">
                    <thead>
                        <tr>
                            <th>Key</th>
                            <th>Scopes</th>
                            <th>Limit</th>
                            <th>Expires</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="k in keys" :key="k.id">
                            <td>
                                <strong>{{ k.name }}</strong>
                                <span v-if="k.firstParty" class="muted">
                                    (first-party)</span
                                >
                                <span class="muted owner">{{ k.owner }}</span>
                            </td>
                            <td>
                                <span
                                    v-for="s in k.scopes"
                                    :key="s"
                                    class="chip"
                                    >{{ s }}</span
                                >
                                <span v-if="!k.scopes.length" class="muted"
                                    >None</span
                                >
                            </td>
                            <td>{{ k.rateLimitPerMin }}/min</td>
                            <td>
                                <template v-if="k.expiresAt">
                                    {{
                                        new Date(
                                            k.expiresAt,
                                        ).toLocaleDateString()
                                    }}
                                    <span
                                        v-if="new Date(k.expiresAt) < new Date()"
                                        class="badge-off"
                                        >Expired</span
                                    >
                                </template>
                                <template v-else>Never</template>
                            </td>
                            <td class="row-actions">
                                <button class="small-btn" @click="openKey(k)">
                                    Edit scopes
                                </button>
                                <button
                                    class="revoke-btn"
                                    :disabled="busy"
                                    @click="revokeKey(k)"
                                >
                                    Revoke
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <p v-else-if="!error" class="empty">No app keys yet.</p>
            </div>
        </section>

        <!-- Create / edit user -->
        <div
            v-if="modal === 'user'"
            class="modal-overlay"
            @click.self="modal = null"
        >
            <form class="modal" @submit.prevent="saveUser">
                <h2>{{ editingUser?.username ?? "New User" }}</h2>
                <template v-if="!editingUser">
                    <div class="form-group">
                        <label for="new-username">Username</label>
                        <input
                            id="new-username"
                            v-model="userForm.username"
                            autocomplete="off"
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label for="new-user-password"
                            >Temporary password (8–128 characters)</label
                        >
                        <input
                            id="new-user-password"
                            v-model="userForm.password"
                            type="password"
                            autocomplete="new-password"
                            minlength="8"
                            required
                        />
                    </div>
                </template>
                <fieldset class="form-group">
                    <legend>Roles</legend>
                    <label
                        v-for="r in Object.values(Role)"
                        :key="r"
                        class="checkbox-label"
                    >
                        <input
                            v-model="userForm.roles"
                            type="checkbox"
                            :value="r"
                        />
                        {{ r }}
                        <span class="muted">{{
                            r === Role.Admin
                                ? "every scope, including this page"
                                : "every scope except admin"
                        }}</span>
                    </label>
                </fieldset>
                <label v-if="editingUser" class="checkbox-label">
                    <input v-model="userForm.isActive" type="checkbox" />
                    Active
                    <span class="muted">turning this off signs them out</span>
                </label>
                <p v-if="modalError" class="error" role="alert">
                    {{ modalError }}
                </p>
                <div class="modal-actions">
                    <button
                        type="button"
                        class="cancel-btn"
                        @click="modal = null"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        class="submit-btn"
                        :disabled="busy || !userForm.roles.length"
                    >
                        {{ busy ? "Saving…" : "Save" }}
                    </button>
                </div>
            </form>
        </div>

        <!-- Reset password -->
        <div
            v-if="modal === 'password'"
            class="modal-overlay"
            @click.self="modal = null"
        >
            <form class="modal" @submit.prevent="resetPassword">
                <h2>Reset password for {{ editingUser?.username }}</h2>
                <div class="form-group">
                    <label for="reset-password"
                        >Temporary password (8–128 characters)</label
                    >
                    <input
                        id="reset-password"
                        v-model="userForm.password"
                        type="password"
                        autocomplete="new-password"
                        minlength="8"
                        required
                    />
                </div>
                <p class="hint">This signs them out everywhere.</p>
                <p v-if="modalError" class="error" role="alert">
                    {{ modalError }}
                </p>
                <div class="modal-actions">
                    <button
                        type="button"
                        class="cancel-btn"
                        @click="modal = null"
                    >
                        Cancel
                    </button>
                    <button type="submit" class="submit-btn" :disabled="busy">
                        {{ busy ? "Saving…" : "Reset password" }}
                    </button>
                </div>
            </form>
        </div>

        <!-- Create key / edit scopes -->
        <div
            v-if="modal === 'key'"
            class="modal-overlay"
            @click.self="modal = null"
        >
            <form class="modal" @submit.prevent="saveKey">
                <h2>
                    {{
                        editingKey ? `Scopes for ${editingKey.name}` : "New Key"
                    }}
                </h2>
                <template v-if="!editingKey">
                    <div class="form-group">
                        <label for="key-name">Name</label>
                        <input id="key-name" v-model="keyForm.name" required />
                    </div>
                    <div class="form-group">
                        <label for="key-owner">Owner contact</label>
                        <input
                            id="key-owner"
                            v-model="keyForm.owner"
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label for="key-limit">Requests per minute</label>
                        <input
                            id="key-limit"
                            v-model.number="keyForm.rateLimitPerMin"
                            type="number"
                            min="1"
                            required
                        />
                    </div>
                    <div class="form-group">
                        <label for="key-expires">Last day (optional)</label>
                        <input
                            id="key-expires"
                            v-model="keyForm.expires"
                            type="date"
                        />
                    </div>
                    <label class="checkbox-label">
                        <input v-model="keyForm.firstParty" type="checkbox" />
                        First-party
                        <span class="muted"
                            >one of our own apps, such as Todd</span
                        >
                    </label>
                </template>
                <fieldset class="form-group">
                    <legend>Scopes</legend>
                    <div class="scope-grid">
                        <label
                            v-for="s in KEY_SCOPES"
                            :key="s"
                            class="checkbox-label"
                        >
                            <input
                                v-model="keyForm.scopes"
                                type="checkbox"
                                :value="s"
                            />
                            {{ s }}
                        </label>
                    </div>
                </fieldset>
                <p v-if="modalError" class="error" role="alert">
                    {{ modalError }}
                </p>
                <div class="modal-actions">
                    <button
                        type="button"
                        class="cancel-btn"
                        @click="modal = null"
                    >
                        Cancel
                    </button>
                    <button type="submit" class="submit-btn" :disabled="busy">
                        {{ busy ? "Saving…" : editingKey ? "Save" : "Create" }}
                    </button>
                </div>
            </form>
        </div>

        <!-- Closes only with its button: Dennys never shows the key again. -->
        <div v-if="issuedKey" class="modal-overlay">
            <div class="modal">
                <h2>Copy this key now</h2>
                <p class="hint">
                    It can't be shown again. If you lose it, revoke it and
                    create a new one.
                </p>
                <code class="issued-key">{{ issuedKey }}</code>
                <div class="modal-actions">
                    <button class="cancel-btn" @click="copyKey">
                        {{ copyLabel }}
                    </button>
                    <button class="submit-btn" @click="issuedKey = ''">
                        I've saved it
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { adminKeyApi, adminUserApi } from "../api";
import SkeletonRows from "../components/SkeletonRows.vue";
import { useAuth } from "../composables/useAuth";
import {
    Role,
    Scope,
    type AppKeyDto,
    type UserDto,
} from "../dennysClient/api";

// Dennys never grants `admin` to a key.
const KEY_SCOPES = Object.values(Scope).filter((s) => s !== Scope.Admin);

const { user: me } = useAuth();

const users = ref<UserDto[]>([]);
const keys = ref<AppKeyDto[]>([]);
const loading = ref(true);
const error = ref("");

const modal = ref<"user" | "password" | "key" | null>(null);
const modalError = ref("");
const busy = ref(false);
const editingUser = ref<UserDto | null>(null);
const editingKey = ref<AppKeyDto | null>(null);
const issuedKey = ref("");
const copyLabel = ref("Copy");

const userForm = ref(blankUser());
const keyForm = ref(blankKey());

function blankUser() {
    return {
        username: "",
        password: "",
        roles: [Role.Organizer] as Role[],
        isActive: true,
    };
}

function blankKey() {
    return {
        name: "",
        owner: "",
        rateLimitPerMin: 60,
        expires: "",
        firstParty: false,
        scopes: KEY_SCOPES.filter((s) => s.endsWith(":read")) as Scope[],
    };
}

// Dennys returns a user's roles, not scopes. Mirrors its Role enum (Scope.kt).
function scopesOf(u: UserDto): Scope[] {
    if (!u.isActive) return [];
    return u.roles.includes(Role.Admin) ? Object.values(Scope) : KEY_SCOPES;
}

onMounted(load);

async function load() {
    error.value = "";
    try {
        const [usersRes, keysRes] = await Promise.all([
            adminUserApi.listUsers(),
            adminKeyApi.listAppKeys(),
        ]);
        users.value = usersRes.data;
        keys.value = keysRes.data;
    } catch (e: any) {
        error.value =
            e?.response?.data?.message ?? "Failed to load users and keys.";
    } finally {
        loading.value = false;
    }
}

function openUser(u?: UserDto) {
    editingUser.value = u ?? null;
    userForm.value = blankUser();
    if (u) {
        userForm.value.roles = [...u.roles];
        userForm.value.isActive = u.isActive;
    }
    modalError.value = "";
    modal.value = "user";
}

function openReset(u: UserDto) {
    openUser(u);
    modal.value = "password";
}

function openKey(k?: AppKeyDto) {
    editingKey.value = k ?? null;
    keyForm.value = blankKey();
    if (k) keyForm.value.scopes = [...k.scopes];
    modalError.value = "";
    modal.value = "key";
}

// Runs a modal's save, then closes it and reloads the lists.
async function save(action: () => Promise<unknown>) {
    busy.value = true;
    modalError.value = "";
    try {
        await action();
        modal.value = null;
        await load();
    } catch (e: any) {
        modalError.value =
            e?.response?.data?.message ?? "Could not save. Try again.";
    } finally {
        busy.value = false;
    }
}

function saveUser() {
    const { username, password, roles, isActive } = userForm.value;
    const target = editingUser.value;
    return save(() =>
        target
            ? adminUserApi.patchUser(target.id, { roles, isActive })
            : adminUserApi.createUser({ username, password, roles }),
    );
}

function resetPassword() {
    const { id } = editingUser.value!;
    const { password } = userForm.value;
    return save(() => adminUserApi.resetUserPassword(id, { password }));
}

function saveKey() {
    const { expires, ...form } = keyForm.value;
    const target = editingKey.value;
    return save(async () => {
        if (target) {
            await adminKeyApi.changeAppKeyScopes(target.id, {
                add: form.scopes.filter((s) => !target.scopes.includes(s)),
                remove: target.scopes.filter((s) => !form.scopes.includes(s)),
            });
            return;
        }
        const res = await adminKeyApi.issueAppKey({
            ...form,
            expiresAt: expires
                ? new Date(`${expires}T23:59:59`).toISOString()
                : null,
        });
        copyLabel.value = "Copy";
        issuedKey.value = res.data.key;
    });
}

async function revokeKey(k: AppKeyDto) {
    if (
        !confirm(
            `Revoke ${k.name}? Any app using it stops working right away. This can't be undone.`,
        )
    )
        return;
    busy.value = true;
    try {
        await adminKeyApi.revokeAppKey(k.id);
        await load();
    } catch (e: any) {
        error.value = e?.response?.data?.message ?? "Failed to revoke the key.";
    } finally {
        busy.value = false;
    }
}

async function copyKey() {
    try {
        await navigator.clipboard.writeText(issuedKey.value);
        copyLabel.value = "Copied!";
    } catch {
        copyLabel.value = "Copy failed";
    }
}
</script>

<style scoped>
.admin-page {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    width: 100%;
    max-width: 1280px;
}

.panel {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    overflow: hidden;
}

.panel-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem 0.75rem;
    padding: 0.85rem 1.25rem;
    border-bottom: 1px solid #e2e8f0;
    background: #f8fafc;
}

.panel-header h2 {
    font-size: 0.95rem;
}

.panel-body {
    padding: 1rem 1.25rem;
    overflow-x: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th,
td {
    text-align: left;
    vertical-align: top;
    padding: 0.5rem 0.75rem 0.5rem 0.25rem;
    border-bottom: 1px solid #f1f5f9;
}

th {
    color: #64748b;
    font-size: 0.75rem;
    text-transform: uppercase;
}

.row-actions {
    white-space: nowrap;
}

.row-actions button + button {
    margin-left: 0.5rem;
}

.chip,
.badge-off {
    display: inline-block;
    margin: 0 0.3rem 0.3rem 0;
    padding: 0.1rem 0.45rem;
    border-radius: 4px;
    background: #e0ecff;
    color: #1d4ed8;
    font-size: 0.75rem;
    white-space: nowrap;
}

.badge-off {
    margin-left: 0.3rem;
    background: #fee2e2;
    color: #b91c1c;
}

.muted,
.hint {
    color: #64748b;
    font-size: 0.8rem;
}

.hint {
    margin-bottom: 0.75rem;
}

.owner {
    display: block;
}

.empty {
    color: #94a3b8;
    font-size: 0.9rem;
}

.error {
    color: #e74c3c;
    font-size: 0.85rem;
}

.status {
    text-align: center;
}

.small-btn {
    padding: 0.3rem 0.7rem;
    background: #e2e8f0;
    color: #1e293b;
    border: none;
    border-radius: 4px;
    font-size: 0.8rem;
    cursor: pointer;
}

.small-btn:hover {
    background: #cbd5e1;
}

.revoke-btn {
    padding: 0.25rem 0.6rem;
    background: none;
    border: 1px solid #fca5a5;
    border-radius: 4px;
    color: #dc2626;
    font-size: 0.8rem;
    cursor: pointer;
}

.revoke-btn:hover {
    background: #fef2f2;
}

.modal-overlay {
    position: fixed;
    inset: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    background: rgba(0, 0, 0, 0.4);
    z-index: 100;
}

.modal {
    width: 100%;
    max-width: 460px;
    max-height: 100%;
    overflow-y: auto;
    padding: 2rem;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.modal h2 {
    margin-bottom: 1.25rem;
    font-size: 1.1rem;
}

.form-group {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    margin-bottom: 1rem;
    border: none;
}

.form-group > label,
legend {
    color: #64748b;
    font-size: 0.8rem;
}

.form-group > input {
    padding: 0.6rem 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    background: #f8fafc;
    color: #1e293b;
    font-size: 0.95rem;
}

.form-group > input:focus {
    outline: none;
    border-color: #3b82f6;
    background: #ffffff;
}

.form-group > .checkbox-label,
.checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.35rem;
    color: #1e293b;
    font-size: 0.9rem;
    cursor: pointer;
}

.checkbox-label input {
    accent-color: #3b82f6;
}

.scope-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.issued-key {
    display: block;
    padding: 0.75rem;
    background: #f1f5f9;
    border-radius: 6px;
    overflow-wrap: anywhere;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
    margin-top: 1.25rem;
}

.cancel-btn,
.submit-btn {
    padding: 0.5rem 1rem;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    background: transparent;
    color: #64748b;
    cursor: pointer;
}

.submit-btn {
    border-color: #3b82f6;
    background: #3b82f6;
    color: #ffffff;
    font-weight: 600;
}

button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>
