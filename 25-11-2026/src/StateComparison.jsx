import React, { createContext, useContext, useReducer } from "react";
import { createSlice, configureStore } from "@reduxjs/toolkit";
import { Provider, useDispatch, useSelector } from "react-redux";

// 1. CONTEXT API + useReducer


const CounterContext = createContext();

function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return 0;

    default:
      return state;
  }
}

function ContextProvider({ children }) {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <CounterContext.Provider value={{ count, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}

function ContextCounter() {
  const { count, dispatch } = useContext(CounterContext);

  return (
    <div>
      <h3>Context API + useReducer</h3>
      <h2>Count: {count}</h2>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        Decrement
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>
    </div>
  );
}


// 2. REDUX TOOLKIT


const counterSlice = createSlice({
  name: "counter",

  initialState: {
    value: 0
  },

  reducers: {
    increment: (state) => {
      state.value += 1;
    },

    decrement: (state) => {
      state.value -= 1;
    },

    reset: (state) => {
      state.value = 0;
    }
  }
});

const { increment, decrement, reset } = counterSlice.actions;

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
});

function ReduxCounter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Redux Toolkit</h3>
      <h2>Count: {count}</h2>

      <button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement
      </button>

      <button onClick={() => dispatch(reset())}>
        Reset
      </button>
    </div>
  );
}


// MAIN COMPARISON


function StateComparison() {
  return (
    <div>
      <h1>React State Management Comparison</h1>

      <h2>1. Context API</h2>
      <p>Context shares data between components.</p>

      <ContextProvider>
        <ContextCounter />
      </ContextProvider>

      <hr />

      <h2>2. useReducer</h2>
      <p>
        useReducer manages state changes using a reducer
        function and actions. It is demonstrated above with
        Context API.
      </p>

      <hr />

      <h2>3. Redux Toolkit</h2>
      <p>
        Redux Toolkit manages global state using a central store.
      </p>

      <Provider store={store}>
        <ReduxCounter />
      </Provider>
    </div>
  );
}

export default StateComparison;