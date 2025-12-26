<template>
  <div>
    <!-- Optional Label, if provided -->
    <label v-if="label" class="text-input mb-1 block" :for="`search_input_${_uid}`">
      {{ label }}
    </label>

    <div class="relative text-input">
      <input
        :id="`search_input_${_uid}`"
        type="text"
        v-model="searchTerm"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="onSearch"
        @focus="isOpen = true"
        @blur="handleBlur"
        class="
            block w-full px-3 py-2 border border-gray-300
            rounded-md shadow-sm focus:outline-none
            placeholder:text-gray-400 bg-white
        "
        :class="variantClass"
      />
      <button
        type="button"
        @click="toggleDropdown"
        class="absolute inset-y-0 right-0 flex items-center px-2 text-gray-500 cursor-pointer"
        :disabled="disabled"
      >
        <!-- Icône SVG simple de flèche vers le bas -->
        <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.23 8.27a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
        </svg>
      </button>

      <ul v-if="isOpen && filteredOptions.length > 0"
        class="absolute z-10 w-full bg-white mt-1 max-h-40 overflow-y-auto shadow-lg rounded-md border border-gray-200">
        <li
          v-for="(option, index) in filteredOptions"
          :key="index"
          @mousedown.prevent="selectOption(option)"
          class="p-2 cursor-pointer hover:bg-gray-100"
        >
          {{ option[optionAttribute] }}
        </li>
      </ul>
      <ul v-else-if="isOpen && filteredOptions.length === 0"
          class="absolute z-10 w-full bg-white mt-1 max-h-40 overflow-y-auto shadow-lg rounded-md border border-gray-200">
        <li class="p-2 text-gray-500">Aucune option trouvée</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, computed, watch, getCurrentInstance } from 'vue';

const props = defineProps({
  modelValue: [String, Number, Object], // Can be a primitive or an object depending on optionValue
  options: {
    type: Array,
    default: () => [],
  },
  optionAttribute: { // Property to display in the option text
    type: String,
    default: 'name',
  },
  optionValue: { // Property to use as the option value
    type: String,
    default: 'id', // Assuming 'id' is a common value field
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
  variant: {
    type: String,
    default: 'default'
  },
  label: String, // New prop for the label above the input
});

const emit = defineEmits(['update:modelValue', 'change']);

// A unique ID for the input, to ensure proper label association
const _uid = getCurrentInstance()?.uid;

const searchTerm = ref('');
const isOpen = ref(false);

// Update searchTerm when modelValue changes externally (e.g., initial load or parent update)
watch(() => props.modelValue, (newValue) => {
  if (newValue !== null && newValue !== undefined) {
    const selected = props.options.find(option => option[props.optionValue] === newValue);
    if (selected) {
      searchTerm.value = selected[props.optionAttribute];
    }
  } else {
    searchTerm.value = '';
  }
}, { immediate: true }); // Run immediately to set initial value

const filteredOptions = computed(() => {
  if (!searchTerm.value) {
    return props.options;
  }
  const lowerCaseSearchTerm = searchTerm.value.toLowerCase();
  return props.options.filter(option =>
    option[props.optionAttribute].toLowerCase().includes(lowerCaseSearchTerm)
  );
});

const onSearch = (event) => {
  // Update searchTerm as the user types
  searchTerm.value = event.target.value;
  isOpen.value = true;
  // If the user types, clear the modelValue until an option is selected
  emit('update:modelValue', null);
  emit('change', null); // Emit change event
};

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
  // When toggling, if closing and no modelValue is set, clear search term
  if (!isOpen.value && !props.modelValue) {
    searchTerm.value = '';
  }
  // If closing and modelValue is set, reset searchTerm to the selected option's label
  if (!isOpen.value && props.modelValue) {
    const selected = props.options.find(option => option[props.optionValue] === props.modelValue);
    if (selected) {
      searchTerm.value = selected[props.optionAttribute];
    }
  }
};

const selectOption = (option) => {
  searchTerm.value = option[props.optionAttribute];
  emit('update:modelValue', option[props.optionValue]);
  emit('change', option[props.optionValue]); // Emit change event
  isOpen.value = false;
};

const handleBlur = () => {
  // A small delay to allow mousedown on options to register before closing
  setTimeout(() => {
    if (!props.modelValue) {
      searchTerm.value = ''; // Clear search term if nothing selected on blur
    } else {
      const selected = props.options.find(option => option[props.optionValue] === props.modelValue);
      if (selected) {
        searchTerm.value = selected[props.optionAttribute];
      }
    }
    isOpen.value = false;
  }, 100);
};

const variantClass = computed(() => {
  if (props.variant === 'none') {
    return 'border-none p-0 bg-transparent';
  }
  return 'border-gray-300';
});
</script>

<style scoped>
/* Add any specific styles for your select here */
</style>