import React, { useState, useEffect } from "react";

// 1. Custom Hook for API Calls
function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function getData() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// 2. Custom Hook for Form Handling
function useForm(initialValues) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData(initialValues);
  };

  return { formData, handleChange, resetForm };
}

// 3. Custom Hook for Window Resize
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    function handleResize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return size;
}

// 4. Custom Hook for Theme Management
function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev =>
      prev === "light" ? "dark" : "light"
    );
  };

  return { theme, toggleTheme };
}

// Main Application Component
function CustomHooks() {

  // API Hook
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  // Form Hook
  const { formData, handleChange, resetForm } = useForm({
    name: "",
    email: ""
  });

  // Window Resize Hook
  const { width, height } = useWindowSize();

  // Theme Hook
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please fill all fields");
      return;
    }

    alert("Registered: " + formData.name);
    resetForm();
  };

  return (
    <div style={{
      padding: "20px",
      background: theme === "dark" ? "#222" : "#fff",
      color: theme === "dark" ? "#fff" : "#222",
      minHeight: "100vh"
    }}>

      <h1>React Custom Hooks</h1>

      {/* API Calls */}
      <h2>1. Employee List</h2>

      {loading && <p>Loading Employees...</p>}
      {error && <p>{error}</p>}

      {data.map(employee => (
        <p key={employee.id}>
          {employee.name} - {employee.email}
        </p>
      ))}

      <hr />

      {/* Form Handling */}
      <h2>2. Employee Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Register</button>

        <button type="button" onClick={resetForm}>
          Reset
        </button>
      </form>

      <hr />

      {/* Window Resize */}
      <h2>3. Window Resize</h2>

      <p>Width: {width}px</p>
      <p>Height: {height}px</p>

      <p>
        {width < 600 ? "Mobile Screen" : "Desktop Screen"}
      </p>

      <hr />

      {/* Theme Management */}
      <h2>4. Theme Management</h2>

      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Change Theme
      </button>

    </div>
  );
}

export default CustomHooks;