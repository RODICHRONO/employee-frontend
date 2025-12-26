<template>
  <button
    :type="type"
    @click="handleClick"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
    :class="[variantClass, sizeClass, colorClass, { 'opacity-50 cursor-not-allowed': disabled || loading }]"
  >
    <span v-if="loading" class="animate-spin mr-2">⚙️</span> <!-- Simple loading spinner -->
    <span v-if="icon" :class="icon" class="mr-2"></span> <!-- Assuming icon is a CSS class for an icon library -->
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';

const props = defineProps({
  type: {
    type: String,
    default: 'button',
  },
  label: String,
  variant: {
    type: String,
    default: 'default', // e.g., 'default', 'outline', 'link', 'none'
  },
  size: {
    type: String,
    default: 'md', // e.g., 'sm', 'md', 'lg'
  },
  color: {
    type: String,
    default: 'primary', // e.g., 'primary', 'gray', 'rose'
  },
  icon: String, // CSS class for an icon
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  roundedFull: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click']);

const handleClick = (event) => {
  if (!props.disabled && !props.loading) {
    emit('click', event);
  }
};

const variantClass = computed(() => {
  switch (props.variant) {
    case 'outline':
      return `bg-white border-${props.color}-300 text-${props.color}-700 hover:bg-${props.color}-50`;
    case 'link':
      return `bg-transparent text-${props.color}-600 hover:underline`;
    case 'none':
        return ''; // No specific background or border, rely on parent for styling
    default: // 'default'
      return `bg-${props.color} text-white hover:bg-${props.color}-dark`;
  }
});

const sizeClass = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'px-3 py-1.5 text-xs';
    case 'lg':
      return 'px-5 py-2.5 text-base';
    default: // 'md'
      return 'px-4 py-2 text-sm';
  }
});

const colorClass = computed(() => {
  switch (props.color) {
    case 'primary':
      return 'bg-primary hover:bg-primary-dark focus:ring-primary';
    case 'gray':
      return 'bg-gray-500 hover:bg-gray-600 focus:ring-gray';
    case 'rose':
      return 'bg-rose-500 hover:bg-rose-600 focus:ring-rose';
    default:
      return 'bg-blue-500 hover:bg-blue-600 focus:ring-blue'; // Fallback
  }
});

</script>

<style scoped>
/* Add any specific styles for your button here */
</style>