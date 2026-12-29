import type { ReactNode } from 'react';

type TBurgerIngredientsBlockProps = {
  title: string;
  jumpId: string;
  children: ReactNode;
};

export const BurgerIngredientsBlock = ({
  title,
  jumpId,
  children,
}: TBurgerIngredientsBlockProps): React.JSX.Element => {
  return (
    <div id={jumpId} className="mt-10">
      <h2 className="text text_type_main-medium">{title}</h2>
      {children}
    </div>
  );
};
