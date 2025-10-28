import { INCREMENT, DECREMENT, RESET } from "../contants/actions";

//  A reducer a function that will the take the previous and an action
// and it will return the new state
// const reducer =(state, action) => {return newState}

const rootReducer = (state, action) => {
  switch (action.type) {
    case INCREMENT:
      return {
        ...state,
        count: state.count + action.payload,
      };

    case DECREMENT:
      return {
        ...state,
        count: state.count - action.payload,
      };

    case RESET:
      return {
        ...state,
        count: 0,
      };

    default:
      return state;
  }
};

export default rootReducer;


 