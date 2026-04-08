<script setup lang="ts">
import { ref } from "vue";
import type { IBanner } from "../pages/MainPage/types/main";
import style from "./Slider.module.scss";
const containerRef = ref(null);
const swiper = useSwiper(containerRef);

const { slides } = defineProps<{
  slides: IBanner[];
}>();

const loaded = ref(false);

const onImageLoad = () => {
  loaded.value = true;
};

const isBeginning = ref(true);
const isEnd = ref(false);

watch(
  () => swiper.instance.value,
  (instance) => {
    if (!instance) return;

    isBeginning.value = instance.isBeginning;
    isEnd.value = instance.isEnd;

    instance.on("slideChange", () => {
      isBeginning.value = instance.isBeginning;
      isEnd.value = instance.isEnd;
    });
  },
  { immediate: true }
);

</script>

<template>
  <div :class="[style['slider-container']]">
    <ClientOnly>
      <swiper-container :pagination="{ clickable: true }" ref="containerRef">
        <swiper-slide
          v-for="slide in slides"
          :key="slide.ID"
          :class="[style['slide']]"
        >
          <div
            :class="[style['image-wrapper'], { [style['is-loaded']!]: loaded }]"
          >
            <NuxtImg
              :src="slide.PREVIEW_PICTURE"
              :alt="slide.NAME || ''"
              loading="lazy"
              width="1200"
              height="400"
              fit="cover"
              placeholder
              :class="[style['slide-image']]"
              @load="onImageLoad"
            />
          </div>
        </swiper-slide>
      </swiper-container>
    </ClientOnly>
    <button
      v-if="swiper.instance?.value"
      :class="[
        style['prev-button'],
        { [style['disabled']!]: isBeginning },
      ]"
      @click="swiper.prev()"
    ></button>
    <button
      v-if="swiper.instance?.value"
      :class="[style['next-button'], { [style['disabled']!]: isEnd }]"
      @click="swiper.next()"
    ></button>
  </div>
</template>
