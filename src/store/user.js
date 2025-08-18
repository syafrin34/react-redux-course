const DEFAULT_STATE = {
  username: "",
  id: "",
  role: "user",
};
export const userReducer = (state = DEFAULT_STATE, action) => {
  if (action.type === "USER_LOGIN") {
    const prevState = { ...state };
    prevState.username = action.payload.username;
    prevState.id = action.payload.id;
    prevState.role = action.payload.role;
    return prevState;
  } else if (action.type === "USER_LOGOUT") {
    return DEFAULT_STATE;
  }
  return state;
};
