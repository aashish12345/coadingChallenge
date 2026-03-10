import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_PRODUCTS_REQUEST,
  FetchProductsRequestAction,
  PaginationMeta,
} from "../actionTypes";
import {
  fetchProductsFailure,
  fetchProductsSuccess,
} from "../actions/productActions";
import { Product } from "../../types/product";

interface ProductsResponse {
  success: boolean;
  products: Product[];
  pagination: PaginationMeta;
  message?: string;
}

const getProductsApi = async (
  page: number,
  limit: number,
  search: string
): Promise<ProductsResponse> => {
  const baseUrl = process.env.REACT_APP_SERVER_URL;

  if (!baseUrl) {
    throw new Error("REACT_APP_SERVER_URL is not configured");
  }

  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
  });
  const response = await fetch(`${baseUrl}/GetAllProducts?${query.toString()}`);
  const data = (await response.json()) as ProductsResponse;

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch products");
  }

  return data;
};

function* fetchProductsWorker(action: FetchProductsRequestAction) {
  try {
    const page = action.payload?.page || 1;
    const limit = action.payload?.limit || 5;
    const search = action.payload?.search || "";
    const data: ProductsResponse = yield call(getProductsApi, page, limit, search);
    yield put(fetchProductsSuccess(data.products, data.pagination));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    yield put(fetchProductsFailure(message));
  }
}

export function* watchProductsSaga() {
  yield takeLatest(FETCH_PRODUCTS_REQUEST, fetchProductsWorker);
}
