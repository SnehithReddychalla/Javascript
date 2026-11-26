import React, {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
} from "react";

import { createSlice, configureStore } from "@reduxjs/toolkit";
import { Provider, useSelector, useDispatch } from "react-redux";

// ==================================================
// 1. CONTEXT API - GLOBAL THEME MANAGEMENT
// ==================================================

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

// ==================================================
// 2. REDUX TOOLKIT - GLOBAL EMPLOYEE MANAGEMENT
// ==================================================

const employeeSlice = createSlice({
  name: "employees",

  initialState: [
    { id: 1, name: "Rahul", department: "IT" },
    { id: 2, name: "Priya", department: "HR" },
  ],

  reducers: {
    addEmployee: (state, action) => {
      state.push(action.payload);
    },

    updateEmployee: (state, action) => {
      const employee = state.find(
        (emp) => emp.id === action.payload.id
      );

      if (employee) {
        employee.name = action.payload.name;
        employee.department = action.payload.department;
      }
    },

    deleteEmployee: (state, action) => {
      return state.filter((emp) => emp.id !== action.payload);
    },
  },
});

const {
  addEmployee,
  updateEmployee,
  deleteEmployee,
} = employeeSlice.actions;

const store = configureStore({
  reducer: {
    employees: employeeSlice.reducer,
  },
});

// ==================================================
// 3. useReducer - LOCAL FORM STATE MANAGEMENT
// ==================================================

const initialFormState = {
  name: "",
  department: "IT",
};

function formReducer(state, action) {
  switch (action.type) {
    case "CHANGE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    case "LOAD_EMPLOYEE":
      return {
        name: action.employee.name,
        department: action.employee.department,
      };

    case "RESET":
      return initialFormState;

    default:
      return state;
  }
}

// ==================================================
// 4. REUSABLE HEADER COMPONENT
// ==================================================

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={styles.header}>
      <h2>Employee Management System</h2>

      <button onClick={toggleTheme}>
        Change to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

// ==================================================
// 5. REUSABLE EMPLOYEE CARD COMPONENT
// ==================================================

function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <div style={styles.card}>
      <h3>{employee.name}</h3>

      <p>Department: {employee.department}</p>

      <button onClick={() => onEdit(employee)}>
        Edit
      </button>

      <button
        onClick={() => onDelete(employee.id)}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
}

// ==================================================
// 6. EMPLOYEE FORM COMPONENT
// ==================================================

function EmployeeForm({ editingEmployee, onCancelEdit }) {
  const [formState, formDispatch] = useReducer(
    formReducer,
    initialFormState
  );

  const reduxDispatch = useDispatch();

  useEffect(() => {
    if (editingEmployee) {
      formDispatch({
        type: "LOAD_EMPLOYEE",
        employee: editingEmployee,
      });
    } else {
      formDispatch({ type: "RESET" });
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    formDispatch({
      type: "CHANGE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formState.name.trim()) {
      alert("Please enter employee name");
      return;
    }

    if (editingEmployee) {
      reduxDispatch(
        updateEmployee({
          id: editingEmployee.id,
          name: formState.name,
          department: formState.department,
        })
      );

      alert("Employee updated successfully!");
      onCancelEdit();
    } else {
      reduxDispatch(
        addEmployee({
          id: Date.now(),
          name: formState.name,
          department: formState.department,
        })
      );

      alert("Employee added successfully!");
    }

    formDispatch({ type: "RESET" });
  };

  return (
    <div style={styles.formContainer}>
      <h3>
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter employee name"
          value={formState.name}
          onChange={handleChange}
        />

        <select
          name="department"
          value={formState.department}
          onChange={handleChange}
        >
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
        </select>

        <button type="submit">
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>

        {editingEmployee && (
          <button type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

// ==================================================
// 7. EMPLOYEE LIST COMPONENT - REDUX SHARED STATE
// ==================================================

function EmployeeList({ onEdit }) {
  const employees = useSelector((state) => state.employees);
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      dispatch(deleteEmployee(id));
    }
  };

  return (
    <div>
      <h3>Employee List ({employees.length})</h3>

      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onEdit={onEdit}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}

// ==================================================
// 8. MAIN DASHBOARD COMPONENT
// ==================================================

function Dashboard() {
  const { theme } = useTheme();

  const [editingEmployee, setEditingEmployee] = useState(null);

  const pageStyle = {
    ...styles.container,
    backgroundColor: theme === "dark" ? "#222" : "#f2f2f2",
    color: theme === "dark" ? "white" : "black",
  };

  return (
    <div style={pageStyle}>
      <Header />

      <hr />

      <EmployeeForm
        editingEmployee={editingEmployee}
        onCancelEdit={() => setEditingEmployee(null)}
      />

      <hr />

      <EmployeeList
        onEdit={(employee) => setEditingEmployee(employee)}
      />
    </div>
  );
}

// ==================================================
// 9. ROOT COMPONENT - CONNECT PROVIDERS
// ==================================================

function StateManagementDemo() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Dashboard />
      </ThemeProvider>
    </Provider>
  );
}

// ==================================================
// 10. INLINE STYLES
// ==================================================

const styles = {
  container: {
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },

  formContainer: {
    margin: "20px 0",
  },

  card: {
    border: "1px solid gray",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "8px",
  },
};

export default StateManagementDemo;