const DEFAULT_STATE = {
  count: 0,
};
export const counterReducer = (state = DEFAULT_STATE, action) => {
  if (action.type == "INCREAMENT_COUNT") {
    const prevState = { ...state };
    prevState.count += 1;
    return prevState;
  } else if (action.type == "DECREAMENT_COUNT") {
    const prevState = { ...state };
    prevState.count -= 1;
    return prevState;
  } else if (action.type == "SET_COUNT") {
    const prevState = { ...state };
    prevState.count = action.payload.newCount;
    return prevState;
  }
  return state;
};
