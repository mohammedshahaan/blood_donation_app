// src/pages/AddDonor.js
import React, { useState } from "react";
import api from "../api";

export default function AddDonor() {
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    city: "",
    contact: ""
  });

  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);

    try {
      const res = await api.post("/donors/add", form);
      setMsg("Donor added successfully!");

      // clear form
      setForm({ name: "", bloodGroup: "", city: "", contact: "" });
    } catch (error) {
      setErr(error.response?.data?.error || "Failed to add donor");
    }
  };

  return (
    <>
      <h2>Add Donor</h2>

      {msg && <div className="message">{msg}</div>}
      {err && <div className="error">{err}</div>}

      <form onSubmit={submit}>
        <input
          name="name"
          placeholder="Donor Name"
          value={form.name}
          onChange={change}
          required
        />

        <select
          name="bloodGroup"
          value={form.bloodGroup}
          onChange={change}
          required
        >
          <option value="">Select Blood Group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>O+</option>
          <option>O-</option>
          <option>AB+</option>
          <option>AB-</option>
        </select>

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={change}
          required
        />

        <input
          name="contact"
          placeholder="Contact Number"
          value={form.contact}
          onChange={change}
          required
        />

        <button type="submit">Add Donor</button>
      </form>
    </>
  );
}
