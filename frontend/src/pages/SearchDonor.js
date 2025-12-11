// src/pages/SearchDonor.js
import React, { useState } from "react";
import api from "../api";

export default function SearchDonor() {
  const [query, setQuery] = useState({ city: "", bloodGroup: "" });
  const [results, setResults] = useState([]);
  const [err, setErr] = useState(null);

  const change = (e) => {
    setQuery({ ...query, [e.target.name]: e.target.value });
  };

  const search = async (e) => {
    e.preventDefault();
    setErr(null);

    try {
      const params = new URLSearchParams(query).toString();
      const res = await api.get(`/donors/search?${params}`);
      setResults(res.data);
    } catch (error) {
      setErr("Failed to search donors");
    }
  };

  return (
    <>
      <h2>Search Donors</h2>

      {err && <div className="error">{err}</div>}

      <form onSubmit={search}>
        <input
          name="city"
          placeholder="City"
          value={query.city}
          onChange={change}
        />

        <input
          name="bloodGroup"
          placeholder="Blood Group (Ex: A+)"
          value={query.bloodGroup}
          onChange={change}
        />

        <button type="submit">Search</button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>City</th>
            <th>Contact</th>
          </tr>
        </thead>

        <tbody>
          {results.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No donors found
              </td>
            </tr>
          ) : (
            results.map((d) => (
              <tr key={d._id}>
                <td>{d.name}</td>
                <td>{d.bloodGroup}</td>
                <td>{d.city}</td>
                <td>{d.contact}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}
