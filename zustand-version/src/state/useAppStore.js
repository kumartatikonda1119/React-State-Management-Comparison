import { create } from "zustand";
import { initialState } from "./initialState.js";

const addItem = (items, product) => {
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

const updateQuantity = (items, productId, quantity) => {
  if (quantity <= 0) {
    return items.filter((item) => item.productId !== productId);
  }
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity } : item,
  );
};

export const useAppStore = create((set) => ({
  ...initialState,
  addItem: (product) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: addItem(state.cart.items, product),
      },
    })),
  removeItem: (productId) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.filter((item) => item.productId !== productId),
      },
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: updateQuantity(state.cart.items, productId, quantity),
      },
    })),
  toggleCart: () =>
    set((state) => ({
      cart: {
        ...state.cart,
        isOpen: !state.cart.isOpen,
      },
    })),
  login: () =>
    set((state) => ({
      user: {
        ...state.user,
        isLoggedIn: true,
      },
    })),
  logout: () =>
    set((state) => ({
      user: {
        ...state.user,
        isLoggedIn: false,
      },
    })),
  setTheme: (theme) =>
    set((state) => ({
      ui: {
        ...state.ui,
        theme,
      },
    })),
  notify: (message, type) =>
    set((state) => ({
      ui: {
        ...state.ui,
        notification: {
          message,
          type,
        },
      },
    })),
  clearNotification: () =>
    set((state) => ({
      ui: {
        ...state.ui,
        notification: null,
      },
    })),
}));
