import { Preloader, Tab } from '@krgaa/react-developer-burger-ui-components';

import { BurgerIngredientsBlock } from '@components/burger-ingredients/block/burger-ingredients-block.tsx';
import { BurgerIngredientsList } from '@components/burger-ingredients/list/burger-ingredients-list.tsx';
import { IngredientDetails } from '@components/ingredient-details/ingredient-details.tsx';
import { Modal } from '@components/modal/modal.tsx';
import { useModal } from '@hooks/useModal.ts';

import type { TDataLoadState, TIngredient } from '@utils/types';

import styles from './burger-ingredients.module.css';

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

  const { isModalOpen, modalValue, openModal, closeModal } = useModal<TIngredient>();

  const jumpToIngredientsBlock = (value: string): void => {
    const htmlElement = document.getElementById(value);
    htmlElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
              <BurgerIngredientsList list={bun} onClick={openModal} />
            </BurgerIngredientsBlock>
            <BurgerIngredientsBlock title="Начинки" jumpId="main">
              <BurgerIngredientsList list={main} onClick={openModal} />
            </BurgerIngredientsBlock>
            <BurgerIngredientsBlock title="Соусы" jumpId="sauce">
              <BurgerIngredientsList list={sauce} onClick={openModal} />
            </BurgerIngredientsBlock>
          </>
        )}
      </main>
      {isModalOpen && modalValue && (
        <Modal title="Детали ингридиента" onClose={closeModal}>
          <IngredientDetails ingredient={modalValue} />
        </Modal>
      )}
    </section>
  );
};
