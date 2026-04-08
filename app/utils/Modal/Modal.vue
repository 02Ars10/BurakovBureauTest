<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="props.isVisible" :class="s['_modal']" @click.self="closeModal">
        <div :class="s['_modal__content']">
          <svg
            @click="closeModal"
            :class="s['_modal__close']"
            width="48"
            height="48"
            viewBox="0 0 48 48"
          >
            <path
              d="M12 36L36 12M12 12L36 36"
              stroke="white"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          <slot></slot>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from "vue";
import s from "./Modal.module.scss";
const props = defineProps<{
  isVisible: boolean;
}>();
const emit = defineEmits(["close"]);

const closeModal = async () => {
  emit("close");
  document.body.classList.remove("hidden");
};
const escapeHandler = (e: KeyboardEvent) => {
  if (e.key === "Escape") {
    closeModal();
  }
};

watch(
  () => props.isVisible,
  (val) => {
    if (!process.client) return;
    if (val) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  },
  { immediate: true },
);
onMounted(() => {
  document.addEventListener("keydown", escapeHandler);
});
onBeforeUnmount(() => {
  document.removeEventListener("keydown", escapeHandler);
});
</script>
