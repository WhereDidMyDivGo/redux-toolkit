import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./todoSlice";

const store = configureStore({
    reducer {
  todos: todoReducer,
}
  //   reducer: {
  //     counter: (state = { value: 0 }, action) => {
  //     //   switch (action.type) {
  //     //     case "increment":
  //     //       return { value: state.value + 1 };
  //     //     case "decrement":
  //     //       return { value: state.value - 1 };
  //     //     default:
  //     //       return state;
  //     //   }
  //     },
  //   },
});


export default store;
