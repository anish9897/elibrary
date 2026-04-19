import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5000/api/users/login", form);
      localStorage.setItem("userInfo", JSON.stringify(data));
      alert("Login successful");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={submitHandler} className="w-50 mx-auto">
      <h2>Login</h2>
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
      <button className="btn btn-primary">Login</button>
    </form>
  );
}

export default Login;