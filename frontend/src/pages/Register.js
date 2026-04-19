import React, { useState } from "react";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5000/api/users/register", form);
      localStorage.setItem("userInfo", JSON.stringify(data));
      alert("Registration successful");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={submitHandler} className="w-50 mx-auto">
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Name"
        className="form-control mb-3"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        type="email"
        placeholder="Email"
        className="form-control mb-3"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        className="form-control mb-3"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <select
        className="form-control mb-3"
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
        <option value="researcher">Researcher</option>
      </select>

      <button className="btn btn-success">Register</button>
    </form>
  );
}

export default Register;