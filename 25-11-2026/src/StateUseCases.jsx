import React, { createContext, useContext, useState, useReducer } from "react";
import { createSlice, configureStore } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

// 1. CONTEXT API - THEME MANAGEMENT


const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeExample() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const boxStyle = {
    padding: "20px",
    margin: "10px 0",
    borderRadius: "10px",
    backgroundColor: theme === "light" ? "#f1f1f1" : "#222",
    color: theme === "light" ? "#222" : "#fff"
  };

  return (
    <div style={boxStyle}>
      <h2>Context API - Theme Management</h2>
      <p>Current theme: {theme}</p>

      <button onClick={toggleTheme}>
        Change Theme
      </button>
    </div>
  );
}
// 2. useReducer - SHOPPING CART


const initialCart = [];

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter(item => item.id !== action.payload);

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

function CartExample() {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  function addProduct(product) {
    dispatch({
      type: "ADD",
      payload: product
    });
  }

  function removeProduct(id) {
    dispatch({
      type: "REMOVE",
      payload: id
    });
  }

  function clearCart() {
    dispatch({ type: "CLEAR" });
  }

  return (
    <div style={{ border: "1px solid gray", padding: "20px", margin: "10px 0" }}>
      <h2>useReducer - Shopping Cart</h2>

      <button onClick={() => addProduct({ id: 1, name: "Laptop" })}>
        Add Laptop
      </button>

      <button onClick={() => addProduct({ id: 2, name: "Mobile" })}>
        Add Mobile
      </button>

      <button onClick={clearCart}>
        Clear Cart
      </button>

      <h3>Cart Items: {cart.length}</h3>

      {cart.map(item => (
        <p key={item.id}>
          {item.name}
          <button onClick={() => removeProduct(item.id)}>
            Remove
          </button>
        </p>
      ))}
    </div>
  );
}

// 3. REDUX TOOLKIT - EMPLOYEE MANAGEMENT

const employeeSlice = createSlice({
  name: "employees",

  initialState: [],

  reducers: {
    addEmployee: (state, action) => {
      state.push(action.payload);
    },

    removeEmployee: (state, action) => {
      return state.filter(employee => employee.id !== action.payload);
    }
  }
});

const { addEmployee, removeEmployee } = employeeSlice.actions;

const store = configureStore({
  reducer: {
    employees: employeeSlice.reducer
  }
});

function EmployeeExample() {
  const employees = useSelector(state => state.employees);
  const dispatch = useDispatch();

  function addNewEmployee() {
    const employee = {
      id: Date.now(),
      name: "New Employee"
    };

    dispatch(addEmployee(employee));
  }

  return (
    <div style={{ border: "1px solid gray", padding: "20px", margin: "10px 0" }}>
      <h2>Redux Toolkit - Employee Management</h2>

      <button onClick={addNewEmployee}>
        Add Employee
      </button>

      <h3>Employee List: {employees.length}</h3>

      {employees.map(employee => (
        <p key={employee.id}>
          {employee.name}
          <button onClick={() => dispatch(removeEmployee(employee.id))}>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}

// =====================================
// MAIN COMPONENT
// =====================================

function StateUseCases() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Suitable Use Cases for State Management</h1>

      <ThemeProvider>
        <ThemeExample />
      </ThemeProvider>

      <CartExample />

      <Provider store={store}>
        <EmployeeExample />
      </Provider>
    </div>
  );
}

export default StateUseCases;