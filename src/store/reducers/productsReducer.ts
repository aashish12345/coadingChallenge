import {
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  PaginationMeta,
  ProductActions,
} from "../actionTypes";
import { Product } from "../../types/product";

export interface ProductsState {
  loading: boolean;
  items: Product[];
  error: string | null;
  pagination: PaginationMeta;
}

const initialState: ProductsState = {
  loading: false,
  items: [],
  error: null,
  pagination: {
    page: 1,
    limit: 5,
    totalItems: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  },
};

export const productsReducer = (
  state = initialState,
  action: ProductActions
): ProductsState => {
  switch (action.type) {
    case FETCH_PRODUCTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_PRODUCTS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload.products,
        pagination: action.payload.pagination,
      };

    case FETCH_PRODUCTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};
