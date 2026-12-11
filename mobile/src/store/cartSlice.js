import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const { quantity = 1, ...product } = action.payload;
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) existing.quantity += quantity;
      else state.items.push({ ...product, quantity });
    },
    removeFromCart(state, action) { state.items = state.items.filter((i) => i.id !== action.payload); },
    increaseQuantity(state, action) { const i = state.items.find((x) => x.id === action.payload); if (i) i.quantity += 1; },
    decreaseQuantity(state, action) { const i = state.items.find((x) => x.id === action.payload); if (i && i.quantity > 1) i.quantity -= 1; },
    clearCart(state) { state.items = []; },
    hydrateCart(state, action) { if (action.payload) state.items = action.payload.items || []; },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart, hydrateCart } = cartSlice.actions;
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.reduce((s, i) => s + i.quantity, 0);
export const selectCartTotal = (state) => state.cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
export default cartSlice.reducer;
