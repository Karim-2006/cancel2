<template>
  <div class="flex flex-col w-full lg:w-[486px] items-start gap-6 p-4 lg:p-6 relative bg-white rounded-xl overflow-hidden">
    <BaseCard class="relative w-full border-none shadow-none">
      <div class="flex flex-col sm:flex-row items-start gap-6 p-4 bg-white rounded-xl">
        <div class="inline-flex flex-col items-center relative flex-[0_0_auto]">
          <div class="relative w-[88px] h-[88px]">
            <div class="flex flex-col w-[88px] h-[88px] items-center justify-center gap-2.5 px-[17px] py-[21px] absolute top-[calc(50.00%_-_44px)] left-[calc(50.00%_-_44px)] bg-bannerorange-100 rounded-[45.5px] border border-solid border-[#b2b2b2]">
              <div class="relative w-fit font-['Rubik'] font-medium text-bannerorange-400 text-[32px] text-center tracking-[0] leading-10 whitespace-nowrap">
                AR
              </div>
            </div>
          </div>

          <div class="inline-flex items-center justify-center gap-2.5 px-2 py-1 relative flex-[0_0_auto] mt-[-30px] bg-[#eff5f3] rounded-[25px]">
            <div class="relative w-fit mt-[-1.00px] font-['Rubik'] font-medium text-[#0c5542] text-xs tracking-[0] leading-[normal] whitespace-nowrap">
              80% complete
            </div>
          </div>
        </div>

        <div class="flex flex-col w-full sm:w-[283px] items-start gap-3 relative">
          <div class="flex flex-col items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
            <div class="relative self-stretch mt-[-1.00px] font-heading-h10-20px-medium font-[number:var(--heading-h10-20px-medium-font-weight)] text-textblack text-[length:var(--heading-h10-20px-medium-font-size)] tracking-[var(--heading-h10-20px-medium-letter-spacing)] leading-[var(--heading-h10-20px-medium-line-height)]">
              Hemant Asware
            </div>

            <div class="flex flex-col items-start justify-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
              <div class="items-center gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <Mail class="relative w-5 h-5" />
                <div class="relative flex-1 mt-[-1.00px] font-['Rubik'] font-normal text-[#626363] text-sm tracking-[0] leading-5">
                  hemant@gmail.com
                </div>
              </div>

              <div class="items-center gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <Phone class="relative w-5 h-5" />
                <div class="relative flex-1 mt-[-1.00px] font-['Rubik'] font-normal text-[#626363] text-sm tracking-[0] leading-5">
                  +91 - 8076514357
                </div>
              </div>
            </div>
          </div>

          <button class="inline-flex flex-col items-center justify-center relative flex-[0_0_auto]">
            <div class="relative w-fit mt-[-1.50px] font-subheadings-sh6-14px-medium font-[number:var(--subheadings-sh6-14px-medium-font-weight)] text-[#0c5542] text-[length:var(--subheadings-sh6-14px-medium-font-size)] text-center tracking-[var(--subheadings-sh6-14px-medium-letter-spacing)] leading-[var(--subheadings-sh6-14px-medium-line-height)] whitespace-nowrap">
              Complete profile
            </div>
            <BaseSeparator class="relative self-stretch w-full h-px mb-[-0.75px] ml-[-0.25px] mr-[-0.25px]" />
          </button>
        </div>
      </div>
    </BaseCard>

    <BaseSeparator class="relative self-stretch w-full h-px" />

    <div class="flex flex-col items-center justify-center gap-3 p-3 relative self-stretch w-full flex-[0_0_auto] rounded-xl overflow-hidden bg-[linear-gradient(90deg,rgba(231,211,255,1)_0%,rgba(251,240,202,1)_100%)]">
      <div class="flex items-center justify-center gap-1 px-0 py-1 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg">
        <div class="relative w-7 h-7 bg-cover bg-[50%_50%]" />
        <div class="relative w-fit font-subheadings-sh5-16px-medium font-[number:var(--subheadings-sh5-16px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh5-16px-medium-font-size)] tracking-[var(--subheadings-sh5-16px-medium-letter-spacing)] leading-[var(--subheadings-sh5-16px-medium-line-height)] whitespace-nowrap">
          Your savings so far:
        </div>
        <div class="w-fit font-[number:var(--subheadings-sh5-16px-medium-font-weight)] text-bannerpurple-700 text-[length:var(--subheadings-sh5-16px-medium-font-size)] leading-[var(--subheadings-sh5-16px-medium-line-height)] whitespace-nowrap relative font-subheadings-sh5-16px-medium tracking-[var(--subheadings-sh5-16px-medium-letter-spacing)]">
          ₹539
        </div>
      </div>

      <div class="w-full sm:w-[322px] font-normal text-[#626363] text-sm text-center leading-5 relative font-['Rubik'] tracking-[0]">
        Well done—your thoughtful shopping has led to meaningful savings.
      </div>
    </div>

    <div class="flex flex-col items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
      <div class="flex flex-col sm:flex-row items-start gap-4 relative self-stretch w-full flex-[0_0_auto]">
        <BaseButton class="flex h-14 items-center gap-3 p-4 relative flex-1 w-full bg-[#eff5f3] rounded-xl border-[1.5px] border-solid border-[#0c5542] hover:bg-[#eff5f3] h-auto">
          <ShoppingCart class="relative w-6 h-6 text-[#0c5542]" />
          <div class="relative flex items-center justify-center flex-1 h-[21px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#0c5542] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
            My orders
          </div>
        </BaseButton>

        <BaseButton class="flex h-14 items-center gap-3 p-4 relative flex-1 w-full bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9] hover:bg-white h-auto">
          <MapPin class="relative w-6 h-6 text-[#111111]" />
          <div class="relative flex items-center justify-center flex-1 h-[21px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
            My addresses
          </div>
        </BaseButton>
      </div>

      <BaseCard class="flex flex-col w-full items-start gap-4 p-4 relative flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
        <div class="flex items-center gap-3 relative self-stretch w-full flex-[0_0_auto]">
          <HelpCircle class="relative w-6 h-6" />
          <div class="relative flex items-center justify-center flex-1 h-[21px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
            Help and support
          </div>
        </div>

        <div class="flex-col items-start gap-3 flex relative self-stretch w-full flex-[0_0_auto]">
          <template v-for="(item, index) in helpSupportItems" :key="index">
            <button class="h-10 flex items-center gap-2 p-2 relative self-stretch w-full rounded overflow-hidden">
              <component :is="item.icon" class="relative w-5 h-5" />
              <div class="relative flex items-center justify-center flex-1 font-['Rubik'] font-normal text-[#111111] text-sm tracking-[0] leading-5">
                {{ item.label }}
              </div>
            </button>
            <BaseSeparator v-if="index < helpSupportItems.length - 1" class="relative self-stretch w-full h-px" />
          </template>
        </div>
      </BaseCard>

      <BaseCard class="flex flex-col w-full items-start justify-center gap-4 p-4 relative flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
        <div class="inline-flex items-center gap-3 relative flex-[0_0_auto]">
          <Info class="relative w-6 h-6" />
          <div class="relative flex items-center justify-center w-full lg:w-[334px] h-[21px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
            About us
          </div>
        </div>

        <div class="flex-col items-start gap-3 flex relative self-stretch w-full flex-[0_0_auto]">
          <template v-for="(item, index) in aboutUsItems" :key="index">
            <button class="h-9 flex items-center gap-2 p-2 relative self-stretch w-full rounded overflow-hidden">
              <component :is="item.icon" class="relative w-5 h-5" />
              <div class="relative flex items-center justify-center flex-1 mt-[-1.00px] font-['Rubik'] font-normal text-[#111111] text-sm tracking-[0] leading-5">
                {{ item.label }}
              </div>
            </button>
            <BaseSeparator v-if="index < aboutUsItems.length - 1" class="relative self-stretch w-full h-px" />
          </template>
        </div>
      </BaseCard>

      <BaseCard class="flex flex-col w-full items-start gap-4 p-4 relative flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
        <button class="flex items-center gap-3 relative self-stretch w-full flex-[0_0_auto]">
          <Settings class="relative w-6 h-6" />
          <div class="relative flex items-center justify-center flex-1 h-[21px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
            Settings
          </div>
        </button>
      </BaseCard>

      <BaseCard class="flex flex-col w-full items-start gap-4 p-4 relative flex-[0_0_auto] bg-white rounded-xl border-[1.5px] border-solid border-[#e9e9e9]">
        <div class="flex items-center gap-3 relative self-stretch w-full flex-[0_0_auto]">
          <div class="relative">
            <Moon class="relative w-6 h-6" />
            <div class="absolute top-px left-[15px] w-2 h-2 bg-[#d00b0b] rounded" />
          </div>
          <div class="relative flex items-center justify-center flex-1 h-[21px] font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
            Dark mode
          </div>
          <div class="inline-flex items-center gap-2.5 pl-1 pr-6 py-1 relative flex-[0_0_auto] bg-white rounded-[30px] overflow-hidden border-[1.5px] border-solid border-[#0c5542]">
            <div class="relative w-4 h-4 bg-[#0c5542] rounded-lg" />
          </div>
        </div>
      </BaseCard>

      <BaseButton class="items-center gap-3 p-4 bg-white rounded-xl overflow-hidden border-[1.5px] border-solid border-[#e9e9e9] flex relative self-stretch w-full flex-[0_0_auto] hover:bg-white h-auto">
        <Share2 class="relative w-6 h-6" />
        <div class="relative flex items-center justify-center w-fit font-subheadings-sh3-18px-medium font-[number:var(--subheadings-sh3-18px-medium-font-weight)] text-[#111111] text-[length:var(--subheadings-sh3-18px-medium-font-size)] tracking-[var(--subheadings-sh3-18px-medium-letter-spacing)] leading-[var(--subheadings-sh3-18px-medium-line-height)] whitespace-nowrap">
          Share the App
        </div>
      </BaseButton>
    </div>
  </div>
</template>

<script setup>
import {
  Mail, Phone, ShoppingCart, MapPin, HelpCircle,
  MessageSquare, Send, MessageCircle, Info, Shield,
  Settings, Moon, Share2
} from 'lucide-vue-next'
import BaseButton from './BaseButton.vue'
import BaseCard from './BaseCard.vue'
import BaseSeparator from './BaseSeparator.vue'

const helpSupportItems = [
  { icon: MessageSquare, label: 'Frequently asked questions (FAQs)' },
  { icon: Send, label: 'Raise a request' },
  { icon: Phone, label: 'Contact us' },
  { icon: MessageCircle, label: 'Chat with us' }
]

const aboutUsItems = [
  { icon: Info, label: 'About Humara Mall' },
  { icon: MessageSquare, label: 'Terms and conditions' },
  { icon: Shield, label: 'Privacy policy' }
]
</script>
