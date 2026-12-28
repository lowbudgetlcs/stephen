<template>
    <div
        v-if="open"
        class="confirm-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        @click.self="$emit('cancel')"
    >
        <div class="confirm-modal">
            <h2>{{ title }}</h2>
            <p class="confirm-message">
                <slot>{{ message }}</slot>
            </p>
            <div class="confirm-actions">
                <button
                    type="button"
                    class="cancel-btn"
                    @click="$emit('cancel')"
                >
                    {{ cancelLabel }}
                </button>
                <button
                    type="button"
                    class="confirm-btn"
                    :class="{ 'confirm-btn-danger': danger }"
                    @click="$emit('confirm')"
                >
                    {{ confirmLabel }}
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";

const props = withDefaults(
    defineProps<{
        open: boolean;
        title: string;
        message?: string;
        confirmLabel?: string;
        cancelLabel?: string;
        danger?: boolean;
    }>(),
    {
        confirmLabel: "Confirm",
        cancelLabel: "Cancel",
        danger: false,
    },
);

const emit = defineEmits<{
    confirm: [];
    cancel: [];
}>();

function onKeydown(e: KeyboardEvent) {
    if (e.key === "Escape" && props.open) {
        emit("cancel");
    }
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onUnmounted(() => window.removeEventListener("keydown", onKeydown));
</script>

<style scoped>
.confirm-overlay {
    position: fixed;
    inset: 0;
    padding: 1rem;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 200;
}

.confirm-modal {
    background: #ffffff;
    border-radius: 12px;
    padding: 2rem;
    width: 100%;
    max-width: 420px;
    max-height: 100%;
    overflow-y: auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.16);
}

.confirm-modal h2 {
    margin-bottom: 0.75rem;
    font-size: 1.1rem;
    color: #1e293b;
}

.confirm-message {
    color: #475569;
    font-size: 0.95rem;
    line-height: 1.5;
}

.confirm-message :deep(strong) {
    font-weight: 600;
}

.confirm-message :deep(strong:not([class])) {
    color: #1e293b;
}

.confirm-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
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

.confirm-btn {
    padding: 0.5rem 1rem;
    background: #3b82f6;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
}

.confirm-btn:hover {
    background: #2563eb;
}

.confirm-btn-danger {
    background: #dc2626;
}

.confirm-btn-danger:hover {
    background: #b91c1c;
}
</style>
