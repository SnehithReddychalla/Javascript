import { useState } from "react";

function useForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: ""
    });
  };

  return {
    formData,
    handleChange,
    resetForm
  };
}

export default useForm;