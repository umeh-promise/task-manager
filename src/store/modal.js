import { defineStore } from "pinia";
import { ref } from "vue";

export const useModalStore = defineStore("modal", () => {
  const isModalOpen = ref(false);

  const setModalState = (state) => {
    isModalOpen.value = state;
  };

  return { isModalOpen, setModalState };
});
