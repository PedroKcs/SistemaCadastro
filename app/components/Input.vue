<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="block text-sm font-medium text-text-primary mb-2">
      {{ label }}
      <span v-if="required" class="text-error-500">*</span>
    </label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :class="[
        'w-full px-4 py-2 rounded-lg border-2 transition-colors duration-200',
        'focus:outline-none',
        inputClasses,
      ]"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="error" class="text-error-500 text-sm mt-1">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  placeholder?: string
  label?: string
  error?: string
  disabled?: boolean
  required?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  label: '',
  error: '',
  disabled: false,
  required: false,
  id: 'input-' + Math.random().toString(36).substr(2, 9),
})

defineEmits<{
  'update:modelValue': [value: string]
}>()

const inputClasses = computed(() => {
  if (props.error) {
    return 'border-error-500 bg-error-50 text-text-primary focus:border-error-700'
  }
  if (props.disabled) {
    return 'border-border-light bg-surface-default text-text-tertiary cursor-not-allowed'
  }
  return 'border-border-default bg-surface-light text-text-primary focus:border-primary-500'
})
</script>
