import { BurgerIngredientsItem } from '@components/burger-ingredients/item/burger-ingredients-item.tsx';

import type { TIngredient } from '@utils/types.ts';

import styles from './burger-ingredients-list.module.css';

type TBurgerIngredientsListProps = {
  list: TIngredient[];
  onClick: (ingredient: TIngredient) => void;
};

export const BurgerIngredientsList = ({
  list,
  onClick,
}: TBurgerIngredientsListProps): React.JSX.Element => {
  return (
    <div className={`${styles.burger_ingredients_list} pt-6 pl-4 pr-4`}>
      {list.map((el) => (
        <BurgerIngredientsItem
          key={el._id}
          ingredient={el}
          onClick={onClick}
          counter={0}
        />
      ))}
    </div>
  );
};
