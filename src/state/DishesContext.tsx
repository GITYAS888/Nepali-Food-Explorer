import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { fetchDishes } from '../api/dishes';
import { describeError } from '../api/http';
import type { Dish } from '../types';

export type LoadStatus = 'loading' | 'success' | 'error';

type DishesState = {
  status: LoadStatus;
  dishes: Dish[];
  filteredDishes: Dish[];
  error?: string;
  query: string;
  setQuery: (text: string) => void;
  reload: () => void;
};

const DishesContext = createContext<DishesState | undefined>(undefined);

export function filterDishes(dishes: Dish[], query: string): Dish[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return dishes;
  return dishes.filter(
    (dish) => dish.name.toLowerCase().includes(needle) || dish.description.toLowerCase().includes(needle),
  );
}

type ProviderProps = {
  children: ReactNode;
  loadDishes?: () => Promise<Dish[]>;
};

export function DishesProvider({ children, loadDishes = fetchDishes }: ProviderProps) {
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [error, setError] = useState<string | undefined>();
  const [query, setQuery] = useState('');
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const thisRequest = ++requestId.current;
    setStatus('loading');
    setError(undefined);
    try {
      const result = await loadDishes();
      if (thisRequest !== requestId.current) return;
      setDishes(result);
      setStatus('success');
    } catch (e) {
      if (thisRequest !== requestId.current) return;
      setError(describeError(e));
      setStatus('error');
    }
  }, [loadDishes]);

  useEffect(() => {
    load();
  }, [load]);

  const filteredDishes = useMemo(() => filterDishes(dishes, query), [dishes, query]);

  const value = useMemo<DishesState>(
    () => ({ status, dishes, filteredDishes, error, query, setQuery, reload: load }),
    [status, dishes, filteredDishes, error, query, load],
  );

  return <DishesContext.Provider value={value}>{children}</DishesContext.Provider>;
}

export function useDishes(): DishesState {
  const context = useContext(DishesContext);
  if (!context) {
    throw new Error('useDishes must be used inside <DishesProvider>');
  }
  return context;
}