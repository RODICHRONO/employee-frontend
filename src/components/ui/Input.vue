<template>
    <div class="flex flex-col gap-1">

        <input
          :type="type"
          :value="modelValue"
          @input="$emit('update:modelValue', $event.target.value)"
          :placeholder="placeholder"
          :required="required"
          :disabled="disabled"
          :min="min"
          :max="max"
          class="
            block w-full px-3 py-2 outline-1 outline-gray-300
            rounded-md shadow-sm focus:outline-2 focus:outline-main-600
            placeholder:text-gray-400 bg-white text-input
          "
          :class="variantClass"
        />
    </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';

const props = defineProps({
  modelValue: [String, Number],
  type: {
    type: String,
    default: 'text',
  },
  placeholder: String,
  required: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  min: [String, Number],
  max: [String, Number],
  variant: {
    type: String,
    default: 'default' // Add a default variant
  },
});

const emit = defineEmits(['update:modelValue', 'change']);

// A simple way to handle variants, you can expand this with more complex logic
const variantClass = computed(() => {
  if (props.variant === 'none') {
    return 'border-none p-0 bg-transparent';
  }
  return 'border-gray-300'; // Default styling
});

// The @change event handler can be handled by the parent component directly or you can re-emit it.
// If you want to re-emit it, you can add @change="$emit('change', $event)" to the input element.
</script>

<style scoped>
/* Add any specific styles for your input here */
</style>