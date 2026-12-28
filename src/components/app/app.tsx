import { useEffect, useState } from 'react';

import { AppHeader } from '@components/app-header/app-header';
import { BurgerConstructor } from '@components/burger-constructor/burger-constructor';
import { BurgerIngredients } from '@components/burger-ingredients/burger-ingredients';
import { Constants } from '@utils/constants';

import type { TDataLoadState, TIngredient } from '@utils/types.ts';

import styles from './app.module.css';

export const App = (): React.JSX.Element => {
  const [state, setState] = useState<TDataLoadState>({
    ingredients: [],
    isLoading: true,
  });

  useEffect(() => {
    fetch(Constants.URL_API_PATH)
      .then((res): Promise<{ data: TIngredient[]; success: boolean }> => {
        if (!res.ok) throw Error('Something goes wrong');

        return res.json();
      })
      .then((json): void => {
        if (!json.success) throw Error('Server return success = false');

        setState({ ingredients: json.data, isLoading: false });
      })
      .catch((error: unknown): void => {
        console.log(error);
        throw Error(`Something goes wrong: ${String(error)}`);
      });
  }, []);

  return (
    <div className={styles.app}>
      <AppHeader />
      <h1 className={`${styles.title} text text_type_main-large mt-10 mb-5 pl-5`}>
        Соберите бургер
      </h1>
      <main className={`${styles.main} pl-5 pr-5`}>
        <BurgerIngredients ingredients={state.ingredients} isLoading={state.isLoading} />
        <BurgerConstructor ingredients={state.ingredients} isLoading={state.isLoading} />
      </main>
    </div>
  );
};
