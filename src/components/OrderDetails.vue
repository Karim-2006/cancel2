<template>
  <div class="inline-flex flex-col items-start gap-12 relative flex-[0_0_auto] w-full lg:w-auto">
    <div class="flex flex-col w-full lg:w-[690px] items-center gap-8 relative flex-[0_0_auto]">
      <div class="flex items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
        <div class="flex w-full items-start gap-4 relative">
          <ArrowLeft class="relative w-8 h-8 flex-shrink-0" />
          <div class="flex items-center gap-2 relative flex-1 grow">
            <div class="flex flex-col items-start gap-2 relative flex-1 grow">
              <div class="relative w-fit mt-[-1.00px] font-heading-h8-28px-medium font-[number:var(--heading-h8-28px-medium-font-weight)] text-[#111111] text-[length:var(--heading-h8-28px-medium-font-size)] tracking-[var(--heading-h8-28px-medium-letter-spacing)] leading-[var(--heading-h8-28px-medium-line-height)] whitespace-nowrap">
                Order Details
              </div>
              <div class="relative w-full font-subheadings-sh5-16px-regular font-[number:var(--subheadings-sh5-16px-regular-font-weight)] text-[#828282] text-[length:var(--subheadings-sh5-16px-regular-font-size)] tracking-[var(--subheadings-sh5-16px-regular-letter-spacing)] leading-[var(--subheadings-sh5-16px-regular-line-height)]">
                Order #121213231231321
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-col items-start gap-6 relative self-stretch w-full flex-[0_0_auto]">
        <div class="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
          <BaseCard class="flex items-start gap-3 p-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
            <div class="flex flex-col sm:flex-row items-start sm:items-center gap-3 relative flex-1 w-full">
              <div class="relative w-[91px] h-[91px] rounded-[15.4px] bg-gray-200 flex-shrink-0" />
              <div class="flex flex-col items-start gap-1 relative flex-1 grow">
                <div class="relative w-fit mt-[-1.00px] font-subheadings-sh5-16px-medium font-[number:var(--subheadings-sh5-16px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh5-16px-medium-font-size)] tracking-[var(--subheadings-sh5-16px-medium-letter-spacing)] leading-[var(--subheadings-sh5-16px-medium-line-height)] whitespace-nowrap">
                  Weavllite
                </div>
                <div class="relative w-fit font-['Rubik'] font-normal text-[#828282] text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Sleeveless Straight Kurta Set
                </div>
                <div class="inline-flex items-start gap-1 relative flex-[0_0_auto]">
                  <div class="relative w-fit mt-[-1.00px] font-['Rubik'] font-normal text-[#666666] text-sm tracking-[0] leading-5 whitespace-nowrap">
                    Size: M
                  </div>
                  <div class="font-[number:var(--sub-heading-SH-12-regular-14-font-weight)] text-[#828282] text-[length:var(--sub-heading-SH-12-regular-14-font-size)] relative w-fit mt-[-1.00px] font-sub-heading-SH-12-regular-14 tracking-[var(--sub-heading-SH-12-regular-14-letter-spacing)] leading-[var(--sub-heading-SH-12-regular-14-line-height)] whitespace-nowrap">
                    |
                  </div>
                  <div class="relative w-fit mt-[-1.00px] font-['Rubik'] font-normal text-[#666666] text-sm tracking-[0] leading-5 whitespace-nowrap">
                    Quantity x1
                  </div>
                </div>
                <div class="inline-flex items-center relative flex-[0_0_auto]">
                  <IndianRupee class="relative w-5 h-5" />
                  <div class="relative flex items-center justify-center w-fit mt-[-0.50px] font-subheadings-sh5-16px-medium font-[number:var(--subheadings-sh5-16px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh5-16px-medium-font-size)] tracking-[var(--subheadings-sh5-16px-medium-letter-spacing)] leading-[var(--subheadings-sh5-16px-medium-line-height)] whitespace-nowrap">
                    444
                  </div>
                </div>
              </div>
            </div>
          </BaseCard>
        </div>

        <div class="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
          <div class="relative flex items-center justify-center self-stretch mt-[-1.50px] font-heading-h9-24px-medium font-[number:var(--heading-h9-24px-medium-font-weight)] text-[#111111] text-[length:var(--heading-h9-24px-medium-font-size)] tracking-[var(--heading-h9-24px-medium-letter-spacing)] leading-[var(--heading-h9-24px-medium-line-height)]">
            Reason for cancellation
          </div>

          <BaseCard class="flex flex-col items-start gap-4 p-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
            <div class="relative flex items-center justify-center self-stretch mt-[-1.50px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#626363] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)]">
              Choose one of the options below
            </div>

            <BaseRadioGroup :options="cancellationReasons" v-model="selectedReason" />
          </BaseCard>
        </div>

        <div class="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
          <div class="w-full sm:w-[230px] mt-[-1.00px] font-[number:var(--heading-h10-20px-medium-font-weight)] text-[#5c5c5c87] text-[length:var(--heading-h10-20px-medium-font-size)] leading-[var(--heading-h10-20px-medium-line-height)] relative flex items-center justify-center font-heading-h10-20px-medium tracking-[var(--heading-h10-20px-medium-letter-spacing)]">
            Cancellation Policy
          </div>
          <div class="self-stretch font-normal text-[#818181] text-sm leading-5 relative flex items-center justify-center font-['Rubik'] tracking-[0]">
            Plans change. We get it—life's unpredictable! That's why we've made our cancellation policy as simple (and kind) as possible
          </div>
        </div>
      </div>
    </div>

    <BaseCard class="flex flex-col sm:flex-row items-center sm:items-start justify-around gap-3 px-4 sm:px-6 py-5 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
      <div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-2 relative flex-1 w-full">
        <div class="flex flex-col items-center justify-center gap-1 relative flex-1 grow">
          <div class="flex items-center gap-1 relative self-stretch w-full flex-[0_0_auto] justify-center">
            <div class="font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] relative w-fit mt-[-1.00px] font-subheadings-sh3-18px-medium tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
              ₹539
            </div>
          </div>
          <div class="relative self-stretch font-['Rubik'] font-normal text-[#828282] text-sm tracking-[0] leading-5 text-center">
            Refund amount
          </div>
        </div>

        <BaseButton class="flex w-full sm:w-[162px] items-center justify-center gap-2 p-2.5 relative bg-[#0c5542] rounded-lg overflow-hidden hover:bg-[#0c5542] h-auto">
          <div class="relative w-fit mt-[-1.00px] font-subheadings-sh6-14px-medium font-[number:var(--subheadings-sh6-14px-medium-font-weight)] text-white text-[length:var(--subheadings-sh6-14px-medium-font-size)] text-center tracking-[var(--subheadings-sh6-14px-medium-letter-spacing)] leading-[var(--subheadings-sh6-14px-medium-line-height)] whitespace-nowrap">
            CANCEL ORDER
          </div>
        </BaseButton>
      </div>
    </BaseCard>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ArrowLeft, IndianRupee } from 'lucide-vue-next'
import BaseCard from './BaseCard.vue'
import BaseButton from './BaseButton.vue'
import BaseRadioGroup from './BaseRadioGroup.vue'

const selectedReason = ref('')

const cancellationReasons = [
  'Order placed by mistake',
  'Incorrect size ordered',
  'Duplicate order created',
  'Product not required anymore',
  'Found a better price',
  'Delayed delivery ancellation',
  'Delivery address is incorrect',
  'Contact number is incorrect',
  'Wants to Change Colour/Style',
  'Other'
]
</script>
