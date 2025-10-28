import { INCREMENT, DECREMENT, RESET } from "../contants/actions";

export const increment = (amount) => {
  return {
    type: INCREMENT,
    payload: amount,
  };
};

export const decrement = (amount) => {
  return {
    type: DECREMENT,
    payload: amount,
  };
};

export const reset = () => {
  return {
    type: RESET,
  };
};

console.log(increment());
