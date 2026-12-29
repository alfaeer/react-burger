import {
  Button,
  CurrencyIcon,
  Preloader,
} from '@krgaa/react-developer-burger-ui-components';

import { BurgerConstructorItem } from '@components/burger-constructor/item/burger-constructor-item.tsx';
import { Modal } from '@components/modal/modal.tsx';
import { OrderDetails } from '@components/order-details/order-details.tsx';
import { useModal } from '@hooks/useModal.ts';

import type { TDataLoadState, TIngredient } from '@utils/types';

import styles from './burger-constructor.module.css';

export const BurgerConstructor = ({
  ingredients,
  isLoading,
}: TDataLoadState): React.JSX.Element => {
  const { isModalOpen, modalValue, openModal, closeModal } = useModal<number>();

  const hardcodedFirstBun = ingredients.find((item) => item.type === 'bun');
  ingredients = ingredients.filter((item) => item.type !== 'bun');

  const ingredientPrice =
    (hardcodedFirstBun?.price ?? 0) * 2 +
    ingredients.reduce((acc, item) => acc + item.price, 0);

  const handleItemDelete = (ingredient: TIngredient): void => {
    console.log(`will be deleted ${ingredient.name}`);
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
            onClick={() => openModal(Math.round(Math.random() * 123456))}
          >
            Оформить заказ
          </Button>
        </div>
      </section>
      {isModalOpen && (
        <Modal title="" onClose={closeModal}>
          <OrderDetails orderId={modalValue} />
        </Modal>
      )}
    </>
  );
};
