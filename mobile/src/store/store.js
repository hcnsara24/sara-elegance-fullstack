import { configureStore } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import cartReducer, { hydrateCart } from "./cartSlice";
import favoritesReducer, { hydrateFavorites } from "./favoritesSlice";

const STORAGE_KEY = "eleganza_mobile_state";

export const store = configureStore({ reducer: { cart: cartReducer, favorites: favoritesReducer } });

AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
  if (saved) {
    const parsed = JSON.parse(saved);
    store.dispatch(hydrateCart(parsed.cart));
    store.dispatch(hydrateFavorites(parsed.favorites));
  }
});

store.subscribe(() => {
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState()));
});
