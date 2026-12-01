import { createStore, applyMiddleware } from 'redux';
import { withExtraArgument } from 'redux-thunk';
import rootReducer from './reducers/index.js';
import { request, axiosInstance } from 'utils/request';

export default function createAppStore(initialState) {
  const store = createStore(rootReducer(), initialState, applyMiddleware(withExtraArgument(axiosInstance)));
  request(store);
  return { store };
}
