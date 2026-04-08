<script setup lang="ts">
import { ref, watch } from "vue";
import { IMaskComponent as imaskInput } from "vue-imask";
import type { InputWithMaskProps } from "./types/mask";

const props = withDefaults(defineProps<InputWithMaskProps>(), {
  minLength: 0,
  modelValue: "",
  required: false,
  autocomplete: "off",
  type: "tel",
});

const emit = defineEmits(["update:modelValue", "update:isValidate"]);
const focused = ref(false);
const error = ref("");

const onFocus = () => {
  focused.value = true;
  error.value = "";
  if (!props.modelValue && props.type === "tel") {
    emit("update:modelValue", "+7 (");
  }
};

const onBlur = () => {
  focused.value = false;
  validate(props.modelValue);
};

const validatePhone = (phone: string): boolean => {
  const phoneRegex = /\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}/;
  const phoneRegexMini = /7\d{3}\d{3}\d{2}\d{2}/;
  return phoneRegex.test(phone) || phoneRegexMini.test(phone);
};

const validate = (value: string) => {
  if (props.required && !value) {
    error.value = `Укажите ${props.label.toLowerCase()}`;
    emit("update:isValidate", false);
  } else if (!validatePhone(value) && props.type === "tel") {
    error.value = "Введён неверный телефон";
    emit("update:isValidate", false);
  } else if (value.length < props.minLength) {
    error.value = `Минимальная длина: ${props.mask.replace(/\s+/g, "").length} символа`;
    emit("update:isValidate", false);
  } else {
    error.value = "";
    emit("update:isValidate", true);
  }
};
const onAccept = (value: string) => {
  emit("update:modelValue", value);
};

watch(
  () => props.modelValue,
  (newValue) => {
    if (!focused.value) {
      validate(newValue);
    }
  },
);
</script>

<template>
  <div class="custom-input">
    <div class="custom-input__phone">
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
      <imaskInput
        :id="id"
        :type="type"
        :mask="mask"
        :value="modelValue"
        @accept="onAccept"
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

<style scoped lang="scss">
.custom-input {
  width: 100%;
  max-width: 400px;
  &__phone {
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
    padding: 15px 30px 15px 15px;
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
