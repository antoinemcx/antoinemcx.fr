<script setup lang="ts">
import UProseImg from "@nuxt/ui/runtime/components/prose/Img.vue";

const props = defineProps({
  src: { type: String, default: "" },
  alt: { type: String, default: "" },
  width: { type: [String, Number], default: undefined },
  height: { type: [String, Number], default: undefined },
  zoom: { type: [Boolean, String], default: true },
});

const isZoom = computed(() => props.zoom !== false && props.zoom !== "false");
</script>

<template>
  <UProseImg
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :zoom="isZoom"
    class="my-2 shadow-sm"
    placeholder
  />
</template>
