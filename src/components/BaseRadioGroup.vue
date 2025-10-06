<template>
  <div class="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
    <div
      v-for="(option, index) in options"
      :key="index"
      class="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]"
    >
      <div class="relative flex items-center justify-center">
        <input
          :id="`radio-${index}`"
          type="radio"
          :value="option"
          :checked="modelValue === option"
          @change="$emit('update:modelValue', option)"
          class="w-6 h-6 border-[1.5px] border-solid border-[#0c5542] rounded-full appearance-none checked:bg-[#0c5542] checked:border-[6px] checked:border-white checked:ring-[1.5px] checked:ring-[#0c5542] cursor-pointer"
        />
      </div>
      <label
        :for="`radio-${index}`"
        class="relative flex items-center justify-center w-fit font-subheadings-sh5-16px-regular font-[number:var(--subheadings-sh5-16px-regular-font-weight)] text-[#828282] text-[length:var(--subheadings-sh5-16px-regular-font-size)] text-center tracking-[var(--subheadings-sh5-16px-regular-letter-spacing)] leading-[var(--subheadings-sh5-16px-regular-line-height)] cursor-pointer"
      >
        {{ option }}
      </label>
    </div>
  </div>
</template>

<script setup>
defineProps({
  options: {
    type: Array,
    required: true
  },
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>
