<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="block text-sm font-medium text-text-primary mb-2">
      {{ label }}
      <span v-if="required" class="text-error-500">*</span>
    </label>
    
    <Listbox v-model="selected" as="div" class="relative">
      <ListboxButton
        :id="id"
        :class="[
          'w-full px-4 py-3 rounded-lg border-2 transition-colors duration-200',
          'focus:outline-none text-left',
          'border-border-default bg-surface-light text-text-primary',
          'focus:border-primary-500 focus:ring-2 focus:ring-primary-100',
        ]"
      >
        <span class="block truncate">{{ selected || 'Selecione uma opção' }}</span>
        <span class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
          <svg class="w-5 h-5 text-text-secondary" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd" />
          </svg>
        </span>
      </ListboxButton>

      <transition
        leave-active-class="transition duration-100 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <ListboxOptions
          class="absolute z-10 w-full mt-1 bg-surface-light border-2 border-border-default rounded-lg shadow-lg max-h-60 overflow-auto"
        >
          <ListboxOption
            v-for="option in options"
            v-slot="{ active, selected }"
            :key="option"
            :value="option"
            as="template"
          >
            <li
              :class="[
                'px-4 py-3 cursor-pointer transition-colors',
                active ? 'bg-primary-100 text-primary-500' : 'bg-surface-light text-text-primary',
                selected ? 'bg-primary-50 font-semibold text-primary-600' : '',
              ]"
            >
              {{ option }}
            </li>
          </ListboxOption>
        </ListboxOptions>
      </transition>
    </Listbox>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/vue'

interface Props {
  modelValue?: string
  options: string[]
  label?: string
  required?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  label: '',
  required: false,
  id: 'dropdown-' + Math.random().toString(36).substr(2, 9),
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const selected = ref(props.modelValue)

watch(selected, (newValue) => {
  emit('update:modelValue', newValue)
})

watch(() => props.modelValue, (newValue) => {
  selected.value = newValue
})
</script>
