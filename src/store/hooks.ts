import { ref, computed } from 'vue';
import { store } from './index';
import type { RootState } from './index';

export function useSelector<T>(selector: (state: RootState) => T): T {
  const state = ref<T>(selector(store.getState()));

  const unsubscribe = store.subscribe(() => {
    state.value = selector(store.getState());
  });

  return computed(() => state.value) as unknown as T;
}

export function useDispatch() {
  return store.dispatch;
}

export { store };