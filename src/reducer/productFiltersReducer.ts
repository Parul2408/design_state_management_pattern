import type { FilterOptions } from '../types';

export type FilterAction =
  | { type: 'SET_CATEGORY'; category: string }
  | { type: 'SET_IN_STOCK_ONLY'; inStockOnly: boolean }
  | { type: 'SET_SORT_BY'; sortBy: FilterOptions['sortBy'] }
  | { type: 'RESET' };

export const initialFilterState: FilterOptions = {
  category: 'All',
  inStockOnly: false,
  sortBy: 'name',
};

export function productFiltersReducer(
  state: FilterOptions,
  action: FilterAction
): FilterOptions {
  switch (action.type) {
    case 'SET_CATEGORY':
      return { ...state, category: action.category };
    case 'SET_IN_STOCK_ONLY':
      return { ...state, inStockOnly: action.inStockOnly };
    case 'SET_SORT_BY':
      return { ...state, sortBy: action.sortBy };
    case 'RESET':
      return initialFilterState;
    default:
      return state;
  }
}
