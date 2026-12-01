import rootReducer from "./reducers/index.js";
import createAppStore from "./createAppStore.js";

export default function configureStore(initialState) {
  const { store } = createAppStore(initialState);
  if (typeof __BUILD_TYPE__ !== "undefined" && __BUILD_TYPE__ === "webpack") {
    const { webpackHot } = import.meta;
    if (webpackHot) {
      webpackHot?.accept("./reducers", () => {
        store.replaceReducer(rootReducer());
      });
    }

  } else {
    const { hot } = import.meta;
    if (hot) {
      hot?.accept("./reducers", () => {
        store.replaceReducer(rootReducer());
      });
    }
  }


  return { store };
}
