import {
  Button,
  CurrencyIcon,
  Preloader,
} from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import { BurgerConstructorItem } from '@components/burger-constructor/item/burger-constructor-item.tsx';
import { Modal } from '@components/modal/modal.tsx';
import { OrderDetails } from '@components/order-details/order-details.tsx';

import type { TDataLoadState, TIngredient } from '@utils/types';

import styles from './burger-constructor.module.css';

type TModalStateType = {
  isOpened: boolean;
  orderId: number | null;
};

export const BurgerConstructor = ({
  ingredients,
  isLoading,
}: TDataLoadState): React.JSX.Element => {
  const [modalState, setModalState] = useState<TModalStateType>({
    isOpened: false,
    orderId: null,
  });

  const hardcodedFirstBun = ingredients.find((item) => item.type === 'bun');
  ingredients = ingredients.filter((item) => item.type !== 'bun');

  const ingredientPrice =
    (hardcodedFirstBun?.price ?? 0) * 2 +
    ingredients.reduce((acc, item) => acc + item.price, 0);

  const handleItemDelete = (ingredient: TIngredient): void => {
    console.log(`will be deleted ${ingredient.name}`);
  };

  const handleModalOpen = (): void => {
    setModalState({ isOpened: true, orderId: Math.round(Math.random() * 123456) });
  };

  const handleModalClose = (): void => {
    setModalState({ isOpened: false, orderId: null });
  };

  return (
    <>
      <section className={styles.burger_constructor}>
        {isLoading && <Preloader />}
        {!isLoading && (
          <div className={`${styles.burger_constructor_content} mb-10 pt-5`}>
            {hardcodedFirstBun && (
              <BurgerConstructorItem
                isLocked={true}
                ingredient={hardcodedFirstBun}
                onDelete={handleItemDelete}
                type="top"
              />
            )}
            <div className={`${styles.burger_constructor_list} mb-5`}>
              {ingredients.map((el) => (
                <BurgerConstructorItem
                  key={el._id}
                  isLocked={false}
                  ingredient={el}
                  onDelete={handleItemDelete}
                  type={undefined}
                />
              ))}
            </div>
            {hardcodedFirstBun && (
              <BurgerConstructorItem
                isLocked={true}
                ingredient={hardcodedFirstBun}
                onDelete={handleItemDelete}
                type="bottom"
              />
            )}
          </div>
        )}
        <div className={`${styles.burger_constructor_footer} mb-3`}>
          <div className={styles.burger_constructor_price}>
            <p className="text text_type_digits-medium">{ingredientPrice}&nbsp;</p>
            <CurrencyIcon type="primary" />
          </div>
          <Button
            htmlType="button"
            size="large"
            type="primary"
            extraClass="ml-10"
            onClick={handleModalOpen}
          >
            Оформить заказ
          </Button>
        </div>
      </section>
      {modalState.isOpened && (
        <Modal title="" onClose={handleModalClose}>
          <OrderDetails orderId={modalState.orderId} />
        </Modal>
      )}
    </>
  );
};
