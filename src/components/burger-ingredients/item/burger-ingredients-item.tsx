import { Counter, CurrencyIcon } from '@krgaa/react-developer-burger-ui-components';

import type { TIngredient } from '@utils/types.ts';

import styles from './burger-ingredient-item.module.css';

type TBurgerIngredientsItemProps = {
  ingredient: TIngredient;
  onClick: (ingredient: TIngredient) => void;
  counter: number;
};

export const BurgerIngredientsItem = ({
  ingredient,
  onClick,
  counter = 0,
}: TBurgerIngredientsItemProps): React.JSX.Element => {
  const { name, price, image } = ingredient;

  const handleClick = (): void => {
    onClick(ingredient);
  };

  return (
    <div className={`${styles.burger_ingredient_item} mb-8`} onClick={handleClick}>
      {counter > 0 && <Counter count={counter} size="default" />}
      <div className="pl-4 pr-4">
        <img src={image} alt="default-ingredient-image" />
        <div className={styles.burger_price_container}>
          {price}&nbsp;
          <CurrencyIcon type="primary" />
        </div>
      </div>
      <p className={`${styles.burger_ingredient_name} text text_type_main-default`}>
        {name}
      </p>
    </div>
  );
};
