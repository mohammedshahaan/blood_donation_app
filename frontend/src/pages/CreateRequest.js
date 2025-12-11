// src/pages/CreateRequest.js
import React, { useState } from "react";
import api from "../api";

export default function CreateRequest() {
  const [form, setForm] = useState({
    patientName: "",
    bloodGroup: "",
    hospital: "",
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
      const res = await api.post("/requests/create", form);
      setMsg("Blood request created successfully!");

      // Clear form
      setForm({
        patientName: "",
        bloodGroup: "",
        hospital: "",
        city: "",
        contact: ""
      });

    } catch (error) {
      setErr(error.response?.data?.error || "Failed to create request");
    }
  };

  return (
    <>
      <h2>Create Blood Request</h2>

      {msg && <div className="message">{msg}</div>}
      {err && <div className="error">{err}</div>}

      <form onSubmit={submit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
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
          <option>A+</option><option>A-</option>
          <option>B+</option><option>B-</option>
          <option>O+</option><option>O-</option>
          <option>AB+</option><option>AB-</option>
        </select>

        <input
          name="hospital"
          placeholder="Hospital Name"
          value={form.hospital}
          onChange={change}
          required
        />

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

        <button type="submit">Create Request</button>
      </form>
    </>
  );
}
