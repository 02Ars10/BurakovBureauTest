<script setup lang="ts">
import type { IHitProduct } from "~/components/pages/MainPage/types/main";
import style from "./CardItem.module.scss";

const { card } = defineProps<{
  card: IHitProduct;
}>();

const emit = defineEmits<{
  (e: "order", card: IHitProduct): void;
}>();
</script>

<template>
  <div v-if="card" :class="[style['product-card']]">
    <div :class="[style['product-card__item']]">
      <NuxtImg
        :src="card.PREVIEW_PICTURE"
        :alt="card.NAME || ''"
        loading="lazy"
        width="400"
        height="400"
        fit="cover"
        placeholder
        :class="[style['product-card__image']]"
      />
    </div>
    <h3 v-if="card.NAME" :class="[style['product-card__title']]">
      {{ card.NAME }}
    </h3>
    <div :class="[style['product-card__info']]">
      <p v-if="card.PRICE" :class="[style['product-card__price']]">
        Цена {{ card.PRICE }}
      </p>
      <button
        @click="emit('order', card)"
        :class="[style['product-card__button']]"
      >
        Заказать
      </button>
    </div>
  </div>
</template>
