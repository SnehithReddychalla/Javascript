import { createContext, useContext, useReducer, useEffect } from "react";

const EmployeeContext = createContext();

const initialState = {
  employees: [],
  loading: false,
  error: ""
};

function employeeReducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true, error: "" };

    case "SUCCESS":
      return {
        ...state,
        employees: action.payload,
        loading: false
      };

    case "ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
}

export function EmployeeProvider({ children }) {
  const [state, dispatch] = useReducer(
    employeeReducer,
    initialState
  );

  async function fetchEmployees() {
    dispatch({ type: "LOADING" });

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await response.json();

      dispatch({
        type: "SUCCESS",
        payload: data
      });
    } catch (error) {
      dispatch({
        type: "ERROR",
        payload: error.message
      });
    }
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <EmployeeContext.Provider
      value={{ state, fetchEmployees }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  return useContext(EmployeeContext);
}