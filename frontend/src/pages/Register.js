// src/pages/Register.js
import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    try {
      const res = await api.post("/auth/register", form);
      setMsg("Registration successful!");
      
      // wait 1 second then redirect to login
      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (error) {
      setErr(error.response?.data?.error || "Registration failed");
    }
  };

  return (
    <>
      <h2>Register</h2>

      {msg && <div className="message">{msg}</div>}
      {err && <div className="error">{err}</div>}

      <form onSubmit={submit}>
        <input 
          name="name" 
          placeholder="Name"
          value={form.name}
          onChange={change}
          required
        />

        <input 
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={change}
          required
        />

        <input 
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={change}
          required
        />

        <button type="submit">Register</button>
      </form>
    </>
  );
}
