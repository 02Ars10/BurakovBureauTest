<script setup lang="ts">
import type { IHitProduct } from "../pages/MainPage/types/main";
import style from "./CardsItem.module.scss";
import CardItem from "./CardItem/CardItem.vue";
import Modal from "~/utils/Modal/Modal.vue";
import { ref } from "vue";
import Input from "~/utils/Input/Input.vue";
import InputWithMask from "~/utils/InputWithMask/InputWithMask.vue";

const fio = ref("");
const phone = ref("");

const isFioValid = ref(false);
const isPhoneValid = ref(false);

const showInputMessage = ref(false);
const inputMessage = ref<string>("");
const messageType = ref<"success" | "error" | "">("");

const { cards } = defineProps<{
  cards: IHitProduct[];
}>();

const openMenu = ref(false);
const selectedCard = ref<IHitProduct | null>(null);
const handleOrder = (card: IHitProduct) => {
  selectedCard.value = card;
  openMenu.value = true;
};

const handleClose = () => {
  openMenu.value = false;
  resetForm();
};

const handleSubmit = () => {
  showInputMessage.value = true;
  if (!isFioValid.value || !isPhoneValid.value) {
    inputMessage.value = "Заполните все поля корректно";
    messageType.value = "error";
    return;
  }

  const formData = {
    product: selectedCard.value?.NAME,
    fio: fio.value,
    phone: phone.value,
  };

  console.log("FORM DATA:", formData);

  inputMessage.value = "Форма успешно отправлена";
  messageType.value = "success";

  setTimeout(() => {
    handleClose();
  }, 1500);
};

const resetForm = () => {
  fio.value = "";
  phone.value = "";
  showInputMessage.value = false;
  messageType.value = "";
  isFioValid.value = false;
  isPhoneValid.value = false;
  selectedCard.value = null;
};
</script>

<template>
  <div v-if="cards" :class="[style['cards-grid']]">
    <CardItem
      @order="handleOrder"
      v-for="card in cards"
      :key="card.ID"
      :card="card"
    />
    <Modal :is-visible="openMenu" @close="handleClose">
      <div :class="[style['cards-modal']]" v-if="selectedCard">
        <Input readonly label="Имя товара" :model-value="selectedCard.NAME" />

        <Input
          label="Ваше ФИО"
          v-model="fio"
          v-model:isValidate="isFioValid"
          required
          mode="FIO"
        />

        <InputWithMask
          v-model="phone"
          :mask="'+7 (000) 000-00-00'"
          label="Телефон"
          v-model:isValidate="isPhoneValid"
          required
        />

        <button :class="[style['button-modal']]" @click="handleSubmit">
          Отправить
        </button>

        <p
          v-if="showInputMessage"
          :class="[
            style['message'],
            messageType === 'success' && style['message--success'],
            messageType === 'error' && style['message--error'],
          ]"
        >
          {{ inputMessage }}
        </p>
      </div>
    </Modal>
  </div>
</template>
