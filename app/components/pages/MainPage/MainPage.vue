<script setup lang="ts">
import { useSeoMeta } from "nuxt/app";
import { useApiFetch } from "../../../composables/api/useFetch.js";
import type { IApiResponse } from "./types/main";
import type { Ref } from "vue";
import styles from './MainPage.module.scss'
import Slider from '@/components/Slider/Slider.vue'
import CardsItem from "~/components/CardsItems/CardsItem.vue";
const { data, pending, error } = await useApiFetch(
  "/test",
);
const typedData = data as Ref<IApiResponse | null>;

useSeoMeta({
  title:
    typedData.value?.meta?.META?.ELEMENT_META_TITLE ??
    "Заголовок Главной страницы",
  description:
    typedData.value?.meta?.META?.ELEMENT_META_DESCRIPTION ??
    "Описание Главной страницы",
  ogTitle: typedData.value?.meta?.META?.ELEMENT_META_TITLE,
  ogDescription: typedData.value?.meta?.META.ELEMENT_META_DESCRIPTION,
});
</script>
<template>
  <div v-if="pending">Загрузка…</div>
  <div v-else-if="error">Ошибка: {{ error.message }}</div>
  <div :class="[styles['main-page']]" v-else>
    <h1>Слайдер баннеров</h1>
    <Slider :slides="typedData?.data.BANNERS ?? []" />
    <h2>Карточки товаров</h2>
    <CardsItem :cards="typedData?.data?.HITS?.[0] ?? []" />
  </div>

</template>
