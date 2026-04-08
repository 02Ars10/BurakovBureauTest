<template>
  <div class="custom-input">
    <div class="custom-input__body">
      <label
        :for="id"
        class="custom-input__label"
        :class="{
          'custom-input__label--active': focused || modelValue,
        }"
      >
        {{ label }}
        <span v-if="required" class="custom-input__required">*</span>
      </label>
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        @input="updateValue"
        @focus="onFocus"
        @blur="onBlur"
        class="custom-input__field"
        :class="{
          'custom-input__field--active': focused || modelValue,
          'custom-input__field--error': error,
        }"
        v-bind="{
          ...(readonly && { readonly }),
          ...(disabled && { disabled }),
        }"
      />
      <svg
        v-if="!error && modelValue && !focused"
        class="custom-input__checkmark"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3.33203 7.99935L6.66536 11.3327L13.332 4.66602"
          stroke="black"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
    <div v-if="error" class="custom-input__error">{{ error }}</div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from "vue";
import type { InputProps } from "./types/input";
const props = withDefaults(defineProps<InputProps>(), {
  modelValue: "",
  type: "text",
  required: false,
  autocomplete: "off",
  minLength: 3,
  maxLength: 100,
});

const emit = defineEmits(["update:modelValue", "update:isValidate"]);

const focused = ref(false);
const error = ref("");

const updateValue = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
  isValidate(target.value);
};

const onFocus = () => {
  focused.value = true;
  error.value = "";
};

const onBlur = () => {
  focused.value = false;
  validate();
};

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

const validate = () => {
  isValidate(props.modelValue);
  validateError();
};

const isValidate = (value: string) => {
  if (props.required && !value) {
    emit("update:isValidate", false);
  } else if (props.type === "email" && !validateEmail(value)) {
    emit("update:isValidate", false);
  } else if (props.mode === "FIO" && value.trim().split(" ").length < 3) {
    emit("update:isValidate", false);
  } else if (value.length < props.minLength) {
    emit("update:isValidate", false);
  } else if (value.length > props.maxLength) {
    emit("update:isValidate", false);
  } else {
    emit("update:isValidate", true);
  }
};

const validateError = () => {
  if (props.required && !props.modelValue) {
    error.value = `Укажите ${
      props.errorText
        ? props.errorText.toLowerCase()
        : props.label.toLowerCase()
    }`;
  } else if (props.type === "email" && !validateEmail(props.modelValue)) {
    error.value = "Введён неверный e-mail";
  } else if (
    props.mode === "FIO" &&
    props.modelValue.trim().split(" ").length < 3
  ) {
    error.value = `Введите полное ФИО`;
  } else if (props.modelValue.length < props.minLength) {
    error.value = `Минимальная длина: ${props.minLength} символа`;
  } else if (props.modelValue.length > props.maxLength) {
    error.value = `Максимальная длина: ${props.maxLength} символов`;
  } else {
    error.value = "";
  }
};

watch(
  () => props.modelValue,
  () => {
    if (!focused.value) {
      validate();
    }
  },
);
</script>
<style lang="scss" scoped>
.custom-input {
  width: 100%;
  max-width: 400px;
  &__body {
    position: relative;
  }
  &__label {
    position: absolute;
    top: 50%;
    transform: translate(0, -50%);
    left: 15px;
    font-weight: 400;
    font-size: 14px;
    line-height: 100%;
    color: #999;
    pointer-events: none;
    transition: all 0.3s ease;

    &--active {
      top: 10px;
      transform: none;
      font-size: 10px;
      color: #999;
    }
    .custom-input__required {
      color: #999;
      margin-left: -2px;
    }
  }
  &__checkmark {
    position: absolute;
    top: 50%;
    right: 15px;
    transform: translateY(-50%);
    pointer-events: none;
    width: 16px;
    height: 16px;
  }
  &__error {
    font-weight: 400;
    font-size: 13px;
    line-height: 120%;
    letter-spacing: -0.02em;
    color: #d12a4b;
    margin-top: 2px;
  }
  &__field {
    width: 100%;
    padding: 25px 41px 10px 15px;
    border: 1px solid #d9d9d9;
    font-weight: 400;
    font-size: 14px;
    line-height: 130%;
    color: #000;
    outline: none;
    transition: border-color 0.3s ease;
    height: 54px;
    background: #f5f5f5;
    &--active {
      padding-top: 20px;
      padding-bottom: 5px;
    }
    &--error {
      border-color: #d12a4b;
    }
    &[readonly] {
        pointer-events: none;
        cursor: not-allowed;
      }
  }

}
</style>
