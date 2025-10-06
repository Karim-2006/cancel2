<template>
  <footer class="flex flex-col lg:flex-row w-full items-start lg:items-center bg-transparent gap-8 lg:gap-0 px-4 lg:px-0">
    <div class="flex flex-col items-start justify-center gap-10 flex-1 rounded-xl">
      <div class="inline-flex flex-col items-start gap-2">
        <h2 class="w-fit mt-[-1.00px] font-semibold text-[#528a7c] text-4xl lg:text-6xl leading-[normal] whitespace-nowrap flex items-center justify-center font-['Rubik'] tracking-[0]">
          Built for digital India
        </h2>

        <p class="w-fit font-medium text-[#0c5542] text-base lg:text-lg leading-[normal] whitespace-nowrap flex items-center justify-center font-['Rubik'] tracking-[0]">
          Trusted by over 34,50,000 Indians
        </p>
      </div>

      <div class="inline-flex flex-col sm:flex-row items-start gap-8 sm:gap-[60px]">
        <div v-for="(partner, index) in partnerLogos" :key="index" class="inline-flex items-center gap-3">
          <span class="w-fit font-normal text-[#818181] text-lg lg:text-xl leading-[normal] whitespace-nowrap flex items-center justify-center font-['Rubik'] tracking-[0]">
            {{ partner.label }}
          </span>

          <div :class="`${partner.width} ${partner.height} bg-gray-300 rounded`" />
        </div>
      </div>
    </div>

    <div class="w-full lg:w-[274px] h-[200px] lg:h-[231px] bg-gray-300 rounded object-cover" />
  </footer>
</template>

<script setup>
const partnerLogos = [
  {
    label: 'Powered by',
    alt: 'Powered by logo',
    width: 'w-[69px]',
    height: 'h-7'
  },
  {
    label: 'Built by',
    alt: 'Lhs',
    width: 'w-[67px]',
    height: 'h-7'
  }
]
</script>
