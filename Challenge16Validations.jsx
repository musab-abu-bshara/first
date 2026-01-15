import React, { useState } from "react";

export default function Challenge16Validations() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState({ name: "", email: "" });
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = { name: "", email: "" };

    if (formData.name.length < 3) {
      newErrors.name = "Name must have at least 3 characters";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Email must contain @";
    }

    setErrors(newErrors);

    if (!newErrors.name && !newErrors.email) {
      setSubmittedData(formData);
    }
  };

  return (
    <div>
      <h2>Form With Validations</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </label>
          {errors.name && (
            <div style={{ color: "red", fontSize: "12px" }}>{errors.name}</div>
          )}
        </div>
        <div>
          <label>
            Email:
            <input
              type="text"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </label>
          {errors.email && (
            <div style={{ color: "red", fontSize: "12px" }}>{errors.email}</div>
          )}
        </div>
        <button type="submit">Submit</button>
      </form>
      {submittedData && (
        <div style={{ marginTop: "20px" }}>
          <h3>Submitted Data:</h3>
          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
        </div>
      )}
    </div>
  );
}
