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

export const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      return {
        ...state,
        items: addItem(state.items, action.payload.product),
      };
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter(
          (item) => item.productId !== action.payload.productId,
        ),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        items: updateQuantity(
          state.items,
          action.payload.productId,
          action.payload.quantity,
        ),
      };
    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: !state.isOpen,
      };
    default:
      return state;
  }
};

export const userReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        isLoggedIn: true,
      };
    case "LOGOUT":
      return {
        ...state,
        isLoggedIn: false,
      };
    default:
      return state;
  }
};

export const uiReducer = (state, action) => {
  switch (action.type) {
    case "SET_THEME":
      return {
        ...state,
        theme: action.payload.theme,
      };
    case "SET_NOTIFICATION":
      return {
        ...state,
        notification: {
          message: action.payload.message,
          type: action.payload.type,
        },
      };
    case "CLEAR_NOTIFICATION":
      return {
        ...state,
        notification: null,
      };
    default:
      return state;
  }
};
