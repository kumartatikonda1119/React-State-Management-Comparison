import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState.js";

const addItemToList = (items, product) => {
  const existing = items.find((item) => item.productId === product.id);
  if (existing) {
    return items.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    );
  }
  return [
    ...items,
    {
      productId: product.id,
      name: product.name,
      quantity: 1,
      price: product.price,
    },
  ];
};

const updateItemQuantity = (items, productId, quantity) => {
  if (quantity <= 0) {
    return items.filter((item) => item.productId !== productId);
  }
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity } : item,
  );
};

const cartSlice = createSlice({
  name: "cart",
  initialState: initialState.cart,
  reducers: {
    addItem: (state, action) => {
      state.items = addItemToList(state.items, action.payload);
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      );
    },
    updateQuantity: (state, action) => {
      state.items = updateItemQuantity(
        state.items,
        action.payload.productId,
        action.payload.quantity,
      );
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { addItem, removeItem, updateQuantity, toggleCart } =
  cartSlice.actions;

export default cartSlice.reducer;
