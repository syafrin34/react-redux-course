const DEFAULT_STATE = {
  items: [],
};
export const cartReducer = (state = DEFAULT_STATE, action) => {
  if (action.type === "CART_GET") {
    const prevState = { ...state };
    prevState.items = action.payload;
    return prevState;
  }
  return state;
};
