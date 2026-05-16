<template>
  <Teleport to="body">
    <div class="fixed top-4 right-4 z-50 space-y-2">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'px-6 py-4 rounded-lg shadow-lg min-w-[300px] max-w-md',
            'flex items-center gap-3 text-white',
            toastClasses[toast.type]
          ]"
        >
          <span class="text-lg">{{ toastIcons[toast.type] }}</span>
          <span class="flex-1">{{ toast.message }}</span>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useToastStore } from '~/stores/toastStore'

const toastStore = useToastStore()
const toasts = computed(() => toastStore.toasts)

const toastClasses = {
  success: 'bg-success-500',
  error: 'bg-error-500',
  info: 'bg-info-500',
  warning: 'bg-warning-500',
  loading: 'bg-primary-500',
}

const toastIcons = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
  loading: '⟳',
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
