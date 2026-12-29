import { useState, useCallback } from 'react';

type TUseModal<T> = {
  isModalOpen: boolean;
  modalValue: T | null;
  openModal: (value: T) => void;
  closeModal: () => void;
};

// кастомные хуки всегда должны начинаться с глагола `use`, чтобы реакт понял, что это хук. Он следит за их вызовами
export const useModal = <T>(): TUseModal<T> => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalValue, setModalValue] = useState<T | null>(null);

  // `useCallback` нужен для того, чтобы зафиксировать ссылку на функцию. Таким образом уменьшится кол-во перерисовок компонента, куда будет передана эта функция
  const openModal = useCallback((value: T): void => {
    setModalValue(value);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback((): void => {
    setIsModalOpen(false);
    setModalValue(null);
  }, []);

  return {
    isModalOpen,
    modalValue,
    openModal,
    closeModal,
  };
};
