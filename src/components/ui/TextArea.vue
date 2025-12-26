<template>
  <textarea
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
    :placeholder="placeholder"
    :required="required"
    :disabled="disabled"
    :maxlength="maxlength"
    class="
        block w-full px-3 py-2 outline-1 outline-gray-300
        rounded-md shadow-sm focus:outline-2 focus:outline-main-600
        placeholder:text-gray-400 bg-white text-input
    "
    :class="variantClass"
  ></textarea>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';

const props = defineProps({
  modelValue: String,
  placeholder: String,
  required: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  maxlength: [String, Number],
  variant: {
    type: String,
    default: 'default'
  },
});

const emit = defineEmits(['update:modelValue']);

const variantClass = computed(() => {
  if (props.variant === 'none') {
    return 'border-none p-0 bg-transparent';
  }
  return 'border-gray-300';
});
</script>

<style scoped>
/* Add any specific styles for your textarea here */
</style>