import {
  ConstructorElement,
  DragIcon,
} from '@krgaa/react-developer-burger-ui-components';

import type { TIngredient } from '@utils/types.ts';

import styles from './burger-constructor-item.module.css';

type TBurgerConstructorItemProps = {
  isLocked: boolean;
  type: 'top' | 'bottom' | undefined;
  ingredient: TIngredient;
  onDelete: (ingredient: TIngredient) => void;
};

export const BurgerConstructorItem = ({
  isLocked,
  ingredient,
  onDelete,
  type,
}: TBurgerConstructorItemProps): React.JSX.Element => {
  return (
    <div className={`${styles.burger_item} mb-4 mr-1`} key={ingredient._id}>
      {!isLocked && <DragIcon type="primary" className={styles.burger_item_dragicon} />}
      <div
        className={`${styles.burger_item_ingredient} ml-2 ${isLocked && 'mb-2 pl-6 pr-4'}`}
      >
        <ConstructorElement
          text={`${ingredient.name} ${isLocked && type && (type === 'top' ? '(верх)' : '(низ)')}`}
          thumbnail={ingredient.image_mobile}
          price={ingredient.price}
          isLocked={isLocked}
          handleClose={() => onDelete(ingredient)}
          type={type}
        />
      </div>
    </div>
  );
};
