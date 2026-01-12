import { takeLatest, all, call, put } from 'redux-saga/effects';
// all: run everything inside and ony complete when all of it is done

import { getCategoriesAndDocuments } from '../../utils/firebase/firebase.utils';

import {
   fetchCategoriesSuccess,
   fetchCategoriesFailed,
} from './categories.action';
import { CATEGORIES_ACTION_TYPES } from './categories.types';

export function* fetchCategoriesAsync() {
   try {
      const categoriesArray = yield call(
         getCategoriesAndDocuments,
         'categories',
      );
      yield put(fetchCategoriesSuccess(categoriesArray));
   } catch (error) {
      yield put(fetchCategoriesFailed(error));
   }
}

// triggers when we call fetchCategoriesStart
export function* onFetchCategories() {
   yield takeLatest(
      CATEGORIES_ACTION_TYPES.FETCH_CATEGORIES_START,
      fetchCategoriesAsync,
   );
}

export function* categoriesSaga() {
   yield all([call(onFetchCategories)]);
}
