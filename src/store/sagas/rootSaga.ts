import { all } from "redux-saga/effects";
import { watchProductsSaga } from "./productsSaga";

export function* rootSaga() {
  yield all([watchProductsSaga()]);
}
