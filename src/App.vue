<template>
  <div class="min-h-screen bg-background p-4 lg:p-8">
    <div class="flex flex-col w-full gap-[60px] max-w-[1400px] mx-auto">
      <div class="flex flex-col lg:flex-row items-start gap-6 lg:gap-6 w-full">
        <ProfileCard />
        <OrderDetails />
      </div>
      <FooterSection />
    </div>
  </div>
</template>

<script setup>
import ProfileCard from './components/ProfileCard.vue'
import OrderDetails from './components/OrderDetails.vue'
import FooterSection from './components/FooterSection.vue'
</script>
