<template>
    <div class="modal-overlay" @click.self="emit('close')">
        <div class="modal">
            <div class="modal-header-row">
                <h2>{{ player?.name ?? "Player" }}</h2>
                <span class="id-badge">ID: {{ playerId }}</span>
            </div>

            <p v-if="loading" class="status">Loading player...</p>
            <template v-else-if="player">
                <form
                    v-if="hasScope(Scope.PlayersWrite)"
                    class="rename-row"
                    @submit.prevent="rename"
                >
                    <input
                        v-model="nameDraft"
                        aria-label="Player name"
                        required
                    />
                    <button
                        type="submit"
                        class="small-btn"
                        :disabled="busy || nameDraft.trim() === player.name"
                    >
                        Save name
                    </button>
                </form>

                <h3>Teams</h3>
                <div v-if="groupedHistory.length" class="teams-list">
                    <div
                        v-for="group in groupedHistory"
                        :key="group.event.id"
                        class="event-group"
                    >
                        <button
                            type="button"
                            class="event-group-header"
                            :aria-expanded="!collapsedEvents.has(group.event.id)"
                            @click="toggleEvent(group.event.id)"
                        >
                            <span class="fold-icon" aria-hidden="true">{{
                                collapsedEvents.has(group.event.id) ? "+" : "−"
                            }}</span>
                            <span>{{ group.event.name }}</span>
                        </button>
                        <div
                            v-if="!collapsedEvents.has(group.event.id)"
                            class="item-list"
                        >
                            <div
                                v-for="(h, i) in group.stints"
                                :key="`${h.team.id}-${h.joinedAt ?? i}`"
                                class="item"
                            >
                                <span class="item-text">
                                    <span class="item-name">{{
                                        h.team.name
                                    }}</span>
                                    <span class="muted">{{
                                        stintDates(h)
                                    }}</span>
                                </span>
                                <button
                                    v-if="
                                        h.joinedAt &&
                                        !h.leftAt &&
                                        hasScope(Scope.TeamsWrite)
                                    "
                                    class="remove-btn"
                                    :disabled="busy"
                                    @click="removeFromTeam(h)"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <p v-else class="empty">Not on any team.</p>

                <h3>Riot accounts</h3>
                <div v-if="player.accounts?.length" class="item-list">
                    <div
                        v-for="account in player.accounts"
                        :key="account.id"
                        class="item"
                    >
                        <code class="puuid" :title="account.riotPuuid">{{
                            account.riotPuuid
                        }}</code>
                        <button
                            v-if="hasScope(Scope.PlayersWrite)"
                            class="remove-btn"
                            :disabled="busy"
                            @click="unlinkAccount(account)"
                        >
                            Unlink
                        </button>
                    </div>
                </div>
                <p v-else class="empty">No linked accounts.</p>

                <form
                    v-if="hasScope(Scope.PlayersWrite)"
                    class="link-account-row"
                    @submit.prevent="linkAccount"
                >
                    <input
                        v-model="newPuuid"
                        placeholder="Riot PUUID (78 chars)"
                        aria-label="Riot PUUID"
                        required
                    />
                    <button
                        type="submit"
                        class="small-btn"
                        :disabled="busy || !newPuuid.trim()"
                    >
                        Link Account
                    </button>
                </form>
            </template>

            <p v-if="error" class="error">{{ error }}</p>
            <div class="modal-actions">
                <button class="cancel-btn" @click="emit('close')">Close</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { accountApi, playerApi, teamApi } from "../api";
import { useAuth } from "../composables/useAuth";
import {
    Scope,
    type HistoryEntryDto,
    type PlayerDto,
    type RiotAccountDto,
} from "../dennysClient/api";

const { hasScope } = useAuth();

const props = defineProps<{ playerId: number }>();
// `changed` fires after any edit so the opener can refresh its own list.
const emit = defineEmits<{ close: []; changed: [] }>();

const player = ref<PlayerDto | null>(null);
// One entry per stint on a team, newest event first.
const history = ref<HistoryEntryDto[]>([]);
const nameDraft = ref("");
const newPuuid = ref("");
const loading = ref(true);
const busy = ref(false);
const error = ref("");
const collapsedEvents = ref<Set<number>>(new Set());

function toggleEvent(eventId: number) {
    const next = new Set(collapsedEvents.value);
    if (next.has(eventId)) next.delete(eventId);
    else next.add(eventId);
    collapsedEvents.value = next;
}

onMounted(load);

async function load() {
    loading.value = true;
    error.value = "";
    try {
        const [playerRes, historyRes] = await Promise.all([
            playerApi.getPlayerById(props.playerId),
            playerApi.getPlayerHistory(props.playerId),
        ]);
        player.value = playerRes.data;
        nameDraft.value = playerRes.data.name;
        history.value = historyRes.data;
    } catch {
        error.value = "Failed to load player.";
    } finally {
        loading.value = false;
    }
}

const groupedHistory = computed(() => {
    const groups: {
        event: HistoryEntryDto["event"];
        stints: HistoryEntryDto[];
    }[] = [];
    const byEventId = new Map<
        number,
        { event: HistoryEntryDto["event"]; stints: HistoryEntryDto[] }
    >();
    for (const entry of history.value) {
        let group = byEventId.get(entry.event.id);
        if (!group) {
            group = { event: entry.event, stints: [] };
            byEventId.set(entry.event.id, group);
            groups.push(group);
        }
        group.stints.push(entry);
    }
    return groups;
});

function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString();
}

function stintDates(h: HistoryEntryDto): string {
    if (!h.joinedAt) return "Played without being rostered";
    const joined = `Joined ${formatDate(h.joinedAt)}`;
    if (h.leftAt) return `${joined} · Left ${formatDate(h.leftAt)}`;
    return joined;
}

async function run(action: () => Promise<unknown>, failure: string) {
    busy.value = true;
    error.value = "";
    try {
        await action();
        emit("changed");
    } catch (e: any) {
        error.value = e?.response?.data?.message ?? failure;
    } finally {
        busy.value = false;
    }
}

function rename() {
    const name = nameDraft.value.trim();
    return run(async () => {
        const res = await playerApi.patchPlayer(props.playerId, { name });
        player.value = { ...res.data, accounts: player.value?.accounts };
    }, "Failed to rename player.");
}

function removeFromTeam(h: HistoryEntryDto) {
    if (
        !confirm(
            `Remove ${player.value?.name} from ${h.team.name} in ${h.event.name}?`,
        )
    )
        return;
    return run(async () => {
        await teamApi.removePlayerFromTeam(
            h.team.id,
            props.playerId,
            h.event.id,
        );
        h.leftAt = new Date().toISOString();
    }, "Failed to remove player from team.");
}

function linkAccount() {
    const riotPuuid = newPuuid.value.trim();
    if (!riotPuuid) return;
    return run(async () => {
        let accountId: number;
        try {
            const created = await accountApi.createRiotAccountDto({
                riotPuuid,
            });
            accountId = created.data.id;
        } catch (e: any) {
            if (e?.response?.status !== 409) throw e;
            const existing = (await accountApi.getAllRiotAccounts()).data.find(
                (a) => a.riotPuuid === riotPuuid,
            );
            if (!existing) throw e;
            accountId = existing.id;
        }
        const res = await playerApi.linkAccountToPlayer(props.playerId, {
            accountId,
        });
        player.value = res.data;
        newPuuid.value = "";
    }, "Failed to link Riot account.");
}

function unlinkAccount(account: RiotAccountDto) {
    if (!confirm(`Unlink this Riot account from ${player.value?.name}?`))
        return;
    return run(async () => {
        await playerApi.removeAccountFromPlayer(props.playerId, account.id);
        if (player.value) {
            player.value.accounts = player.value.accounts?.filter(
                (a) => a.id !== account.id,
            );
        }
    }, "Failed to unlink account.");
}
</script>

<style scoped>
.modal-overlay {
    position: fixed;
    inset: 0;
    padding: 1rem;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 110;
}

.modal {
    background: #ffffff;
    border-radius: 12px;
    padding: 2rem;
    width: 100%;
    max-width: 520px;
    max-height: 100%;
    overflow-y: auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.modal-header-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.modal-header-row h2 {
    font-size: 1.1rem;
    overflow-wrap: anywhere;
}

.id-badge {
    font-size: 0.8rem;
    color: #64748b;
    background: #f1f5f9;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
}

h3 {
    font-size: 0.85rem;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.03em;
    margin: 1.25rem 0 0.75rem;
}

.rename-row,
.link-account-row {
    display: flex;
    gap: 0.5rem;
}

.link-account-row {
    margin-top: 0.75rem;
}

.rename-row input,
.link-account-row input {
    flex: 1;
    min-width: 0;
    padding: 0.5rem 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 0.95rem;
    color: #1e293b;
    background: #f8fafc;
}

.rename-row input:focus,
.link-account-row input:focus {
    outline: none;
    border-color: #3b82f6;
    background: #ffffff;
}

.teams-list {
    height: 220px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 0.6rem;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background: #f8fafc;
}

.event-group {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.event-group-header {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    width: 100%;
    padding: 0.2rem 0.25rem;
    background: none;
    border: none;
    border-radius: 4px;
    font-size: 0.78rem;
    font-weight: 600;
    color: #475569;
    text-align: left;
    cursor: pointer;
}

.event-group-header:hover {
    background: #e2e8f0;
    color: #1e293b;
}

.fold-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1rem;
    height: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 3px;
    background: #ffffff;
    font-size: 0.75rem;
    line-height: 1;
    flex-shrink: 0;
}

.item-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0.75rem;
    background: #f1f5f9;
    border-radius: 6px;
    font-size: 0.9rem;
}

.item-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.item-name {
    font-weight: 600;
}

.muted {
    font-size: 0.8rem;
    color: #64748b;
}

.puuid {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.8rem;
    color: #475569;
}

.small-btn {
    padding: 0.3rem 0.7rem;
    background: #e2e8f0;
    color: #1e293b;
    border: none;
    border-radius: 4px;
    font-size: 0.8rem;
    cursor: pointer;
    white-space: nowrap;
}

.small-btn:hover:not(:disabled) {
    background: #cbd5e1;
}

.remove-btn {
    flex-shrink: 0;
    padding: 0.2rem 0.5rem;
    background: none;
    border: 1px solid #fca5a5;
    border-radius: 4px;
    color: #ef4444;
    font-size: 0.75rem;
    cursor: pointer;
}

.remove-btn:hover:not(:disabled) {
    background: #fef2f2;
}

button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.status,
.empty {
    color: #94a3b8;
    font-size: 0.9rem;
}

.error {
    color: #e74c3c;
    font-size: 0.85rem;
    margin-top: 1rem;
}

.modal-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 1.5rem;
}

.cancel-btn {
    padding: 0.5rem 1rem;
    background: transparent;
    color: #64748b;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    cursor: pointer;
}

.cancel-btn:hover {
    background: #f1f5f9;
}

@media (max-width: 600px) {
    .modal {
        padding: 1.25rem;
    }
}
</style>
