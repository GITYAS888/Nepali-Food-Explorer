// Loads the long description for ONE dish when the detail screen opens.
import { useCallback, useEffect, useRef, useState } from 'react';

import { fetchDishDetails } from '../api/dishes';
import { describeError } from '../api/http';
import type { DishDetails } from '../types';

type State =
  | { status: 'loading' }
  | { status: 'success'; details: DishDetails }
  | { status: 'error'; message: string };

export function useDishDetails(title: string) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const thisRequest = ++requestId.current;
    setState({ status: 'loading' });
    try {
      const details = await fetchDishDetails(title);
      if (thisRequest === requestId.current) setState({ status: 'success', details });
    } catch (e) {
      if (thisRequest === requestId.current) setState({ status: 'error', message: describeError(e) });
    }
  }, [title]);

  useEffect(() => {
    load();
  }, [load]);

  return { state, retry: load };
}
