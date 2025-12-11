// src/pages/ViewRequests.js
import React, { useEffect, useState } from "react";
import api from "../api";

export default function ViewRequests() {
  const [list, setList] = useState([]);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/requests");
        setList(res.data || []);
      } catch (error) {
        setErr("Failed to load requests");
      }
    };

    load();
  }, []);

  return (
    <>
      <h2>Blood Requests</h2>

      {err && <div className="error">{err}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Blood Group</th>
            <th>Hospital</th>
            <th>City</th>
            <th>Contact</th>
          </tr>
        </thead>

        <tbody>
          {list.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No requests found
              </td>
            </tr>
          ) : (
            list.map((r) => (
              <tr key={r._id}>
                <td>{r.patientName}</td>
                <td>{r.bloodGroup}</td>
                <td>{r.hospital}</td>
                <td>{r.city}</td>
                <td>{r.contact}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}
