import React, { createContext, useContext, useState, useReducer } from "react";
import { createSlice, configureStore } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

// =======================================
// EXAMPLE 1: CONTEXT API - THEME SWITCHER
// =======================================

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeChild() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const styles = {
    padding: "20px",
    margin: "10px",
    borderRadius: "10px",
    backgroundColor: theme === "light" ? "#eeeeee" : "#222222",
    color: theme === "light" ? "#222222" : "#ffffff"
  };

  return (
    <div style={styles}>
      <h3>Child Component</h3>
      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

function ContextExample() {
  return (
    <ThemeProvider>
      <div style={{ border: "1px solid gray", padding: "15px" }}>
        <h2>1. Context API - Theme Switcher</h2>
        <p>Context shares the theme with child components.</p>

        <ThemeChild />
      </div>
    </ThemeProvider>
  );
}

// =======================================
// EXAMPLE 2: useReducer - SHOPPING CART
// =======================================

const initialCart = [];

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter((item) => item.id !== action.payload);

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

function CartExample() {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 }
  ];

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div style={{ border: "1px solid gray", padding: "15px", marginTop: "20px" }}>
      <h2>2. useReducer - Shopping Cart</h2>
      <p>Manage cart items using actions and a reducer.</p>

      <h3>Products</h3>

      {products.map((product) => (
        <div key={product.id} style={{ marginBottom: "10px" }}>
          {product.name} - ₹{product.price}

          <button
            onClick={() =>
              dispatch({
                type: "ADD",
                payload: product
              })
            }
          >
            Add to Cart
          </button>
        </div>
      ))}

      <hr />

      <h3>Cart Items: {cart.length}</h3>

      {cart.map((item, index) => (
        <div key={'${item.id}-${index}'}>
          {item.name} - ₹{item.price}

          <button
            onClick={() =>
              dispatch({
                type: "REMOVE",
                payload: index
              })
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h3>Total Price: ₹{totalPrice}</h3>

      <button onClick={() => dispatch({ type: "CLEAR" })}>
        Clear Cart
      </button>
    </div>
  );
}

// =======================================
// EXAMPLE 3: REDUX TOOLKIT - EMPLOYEES
// =======================================

const employeeSlice = createSlice({
  name: "employees",

  initialState: [],

  reducers: {
    addEmployee: (state, action) => {
      state.push(action.payload);
    },

    deleteEmployee: (state, action) => {
      return state.filter(
        (employee) => employee.id !== action.payload
      );
    }
  }
});

const { addEmployee, deleteEmployee } = employeeSlice.actions;

const store = configureStore({
  reducer: {
    employees: employeeSlice.reducer
  }
});

function EmployeeExample() {
  const employees = useSelector((state) => state.employees);
  const dispatch = useDispatch();

  const [employeeName, setEmployeeName] = useState("");

  function handleAddEmployee() {
    if (employeeName.trim() === "") {
      alert("Please enter employee name");
      return;
    }

    dispatch(
      addEmployee({
        id: Date.now(),
        name: employeeName
      })
    );

    setEmployeeName("");
  }

  return (
    <div style={{ border: "1px solid gray", padding: "15px", marginTop: "20px" }}>
      <h2>3. Redux Toolkit - Employee Management</h2>
      <p>Redux stores employee data centrally.</p>

      <input
        type="text"
        placeholder="Enter employee name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
      />

      <button onClick={handleAddEmployee}>
        Add Employee
      </button>

      <h3>Employee List: {employees.length}</h3>

      {employees.length === 0 && <p>No employees added.</p>}

      {employees.map((employee) => (
        <div key={employee.id} style={{ margin: "10px 0" }}>
          {employee.name}

          <button
            onClick={() => dispatch(deleteEmployee(employee.id))}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

// =======================================
// MAIN COMPONENT
// =======================================

function StateManagementPractice() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React State Management Practice</h1>

      <ContextExample />

      <CartExample />

      <Provider store={store}>
        <EmployeeExample />
      </Provider>
    </div>
  );
}

export default StateManagementPractice;