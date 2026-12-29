import { CloseIcon } from '@krgaa/react-developer-burger-ui-components';
import { type ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { ModalOverlay } from '@components/modal-overlay/modal-overlay.tsx';

import styles from './modal.module.css';

type TModalType = {
  title: string;
  children: ReactNode;
  onClose: () => void;
};

const modalRoot = document.getElementById('modal');

export const Modal = ({ title, children, onClose }: TModalType): React.JSX.Element => {
  useEffect(() => {
    function handleEscape(event: KeyboardEvent): void {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keyup', handleEscape);

    return (): void => {
      document.removeEventListener('keyup', handleEscape);
    };
  }, []);

  return createPortal(
    <>
      <ModalOverlay onClose={onClose} />
      <div className={styles.modal_container}>
        <h2 className={`${styles.modal_title} text text_type_main-large`}>{title}</h2>
        <CloseIcon type="primary" onClick={onClose} className={styles.modal_close} />
        {children}
      </div>
    </>,
    modalRoot!
  );
};
