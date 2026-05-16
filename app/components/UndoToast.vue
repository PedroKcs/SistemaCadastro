<template>
  <Teleport to="body">
    <Transition name="toast">
      <div
        v-if="isVisible"
        class="fixed top-4 right-4 z-50 bg-secondary-800 text-white px-6 py-4 rounded-lg shadow-xl min-w-[350px] flex items-center justify-between gap-4"
      >
        <div class="flex items-center gap-3">
          <span class="text-lg">🗑️</span>
          <span>{{ message }}</span>
        </div>
        
        <Button
          variant="primary"
          size="md"
          @click="onUndo"
        >
          Desfazer
        </Button>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import Button from '~/components/Button.vue'

interface Props {
  isVisible: boolean
  message: string
  duration?: number
}

const props = withDefaults(defineProps<Props>(), {
  duration: 5000,
})

const emit = defineEmits<{
  undo: []
  expired: []
}>()

let timeoutId: NodeJS.Timeout | null = null

const onUndo = () => {
  if (timeoutId) {
    clearTimeout(timeoutId)
  }
  emit('undo')
}

watch(() => props.isVisible, (visible) => {
  if (visible) {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    
    timeoutId = setTimeout(() => {
      emit('expired')
    }, props.duration)
  } else {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
  }
})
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
