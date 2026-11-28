<script setup lang="ts">
import UProseImg from "@nuxt/ui/runtime/components/prose/Img.vue";

defineProps<{
  imageLinks: string[];
}>();
</script>

<template>
  <!-- Carousel if multiple images -->
  <div v-if="imageLinks.length > 1" class="pb-8">
    <UCarousel
      v-slot="{ item }"
      auto-height
      arrows
      dots
      :items="imageLinks"
      :ui="{
        container: 'transition-[height]',
        dot: 'w-6 h-1',
      }"
      class="max-w-[85%] mx-auto"
    >
      <div class="flex justify-center w-full">
        <UProseImg :src="item" alt="" :height="450" class="rounded-md" />
      </div>
    </UCarousel>
  </div>

  <!-- Single image -->
  <UProseImg
    v-else
    :src="imageLinks[0]!"
    alt=""
    :height="450"
    class="rounded-md"
    placeholder
  />
</template>
