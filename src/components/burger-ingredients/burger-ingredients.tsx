import { Preloader, Tab } from '@krgaa/react-developer-burger-ui-components';
import { useState } from 'react';

import { BurgerIngredientsBlock } from '@components/burger-ingredients/block/burger-ingredients-block.tsx';
import { BurgerIngredientsList } from '@components/burger-ingredients/list/burger-ingredients-list.tsx';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details.tsx';
import { Modal } from '@components/modal/modal.tsx';

import type { TDataLoadState, TIngredient } from '@utils/types';

import styles from './burger-ingredients.module.css';

type TModalStateType = {
  isOpened: boolean;
  ingredient: TIngredient | null;
};

export const BurgerIngredients = ({
  ingredients,
  isLoading,
}: TDataLoadState): React.JSX.Element => {
  const { bun, main, sauce } = ingredients.reduce<Record<string, TIngredient[]>>(
    (acc, item) => {
      return { ...acc, [item.type]: [...(acc[item.type] ?? []), item] };
    },
    { bun: [], main: [], sauce: [] }
  );

  const [modalState, setModalState] = useState<TModalStateType>({
    isOpened: false,
    ingredient: null,
  });

  const jumpToIngredientsBlock = (value: string): void => {
    const htmlElement = document.getElementById(value);
    htmlElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleModalOpen = (ingredient: TIngredient): void => {
    setModalState({ isOpened: true, ingredient: ingredient });
  };

  const handleModalClose = (): void => {
    setModalState({ isOpened: false, ingredient: null });
  };

  return (
    <section className={styles.burger_ingredients}>
      <nav>
        <ul className={styles.menu}>
          <Tab value="bun" active={false} onClick={jumpToIngredientsBlock}>
            Булки
          </Tab>
          <Tab value="main" active={false} onClick={jumpToIngredientsBlock}>
            Начинки
          </Tab>
          <Tab value="sauce" active={false} onClick={jumpToIngredientsBlock}>
            Соусы
          </Tab>
        </ul>
      </nav>
      <main className={`${styles.burger_ingredients_container} custom-scroll`}>
        {isLoading && <Preloader />}
        {!isLoading && ingredients && (
          <>
            <BurgerIngredientsBlock title="Булки" jumpId="bun">
              <BurgerIngredientsList list={bun} onClick={handleModalOpen} />
            </BurgerIngredientsBlock>
            <BurgerIngredientsBlock title="Начинки" jumpId="main">
              <BurgerIngredientsList list={main} onClick={handleModalOpen} />
            </BurgerIngredientsBlock>
            <BurgerIngredientsBlock title="Соусы" jumpId="sauce">
              <BurgerIngredientsList list={sauce} onClick={handleModalOpen} />
            </BurgerIngredientsBlock>
          </>
        )}
      </main>
      {modalState.isOpened && modalState.ingredient && (
        <Modal title="Детали ингридиента" onClose={handleModalClose}>
          <IngredientDetails ingredient={modalState.ingredient} />
        </Modal>
      )}
    </section>
  );
};
