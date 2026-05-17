<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
        @click.self="onCancel"
      >
        <div class="bg-surface-light rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
          <h3 class="text-xl font-bold text-text-primary mb-4">
            {{ title }}
          </h3>
          
          <p class="text-text-secondary mb-6">
            {{ message }}
          </p>

          <div class="flex gap-3 justify-end">
            <Button
              variant="secondary"
              size="md"
              @click="onCancel"
              class="border-2 border-primary-500 text-primary-500 bg-transparent hover:bg-primary-50"
            >
              {{ cancelText }}
            </Button>
            
            <button
              @click="onConfirm"
              class="px-6 py-2 bg-error-500 text-white rounded-lg hover:bg-error-600 transition-colors font-medium"
            >
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import Button from '~/components/Button.vue'

interface Props {
  isOpen: boolean
  title?: string
  message?: string
  confirmText?: string
  cancelText?: string
}

withDefaults(defineProps<Props>(), {
  title: 'Confirmar',
  message: 'Tem certeza que deseja continuar?',
  confirmText: 'Confirmar',
  cancelText: 'Cancelar',
})

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

const onConfirm = () => {
  emit('confirm')
}

const onCancel = () => {
  emit('cancel')
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .bg-surface-light,
.modal-leave-active .bg-surface-light {
  transition: transform 0.3s ease;
}

.modal-enter-from .bg-surface-light,
.modal-leave-to .bg-surface-light {
  transform: scale(0.9);
}
</style>
