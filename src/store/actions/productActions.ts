import {
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FetchProductsParams,
  FetchProductsFailureAction,
  FetchProductsRequestAction,
  FetchProductsSuccessAction,
  PaginationMeta,
} from "../actionTypes";
import { Product } from "../../types/product";

export const fetchProductsRequest = (
  params: FetchProductsParams = {}
): FetchProductsRequestAction => ({
  type: FETCH_PRODUCTS_REQUEST,
  payload: params,
});

export const fetchProductsSuccess = (
  products: Product[],
  pagination: PaginationMeta
): FetchProductsSuccessAction => ({
  type: FETCH_PRODUCTS_SUCCESS,
  payload: {
    products,
    pagination,
  },
});

export const fetchProductsFailure = (
  errorMessage: string
): FetchProductsFailureAction => ({
  type: FETCH_PRODUCTS_FAILURE,
  payload: errorMessage,
});
