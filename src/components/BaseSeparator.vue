<template>
  <div :class="separatorClasses"></div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  className: {
    type: String,
    default: 'relative self-stretch w-full h-px bg-border'
  }
})

const separatorClasses = computed(() => {
  return props.className
})
</script>
