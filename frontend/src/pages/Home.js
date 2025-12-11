// src/pages/Home.js
import React from "react";

export default function Home() {
  return (
    <>
      <h2>Blood Donation Web App</h2>
      <p>
        Welcome to LifeLink — a simple web platform to connect blood donors and recipients.
        Use the navigation above to register, login, add donors, search donors, and create requests.
      </p>

      <h3>How it works</h3>
      <ul>
        <li>Register as a user (donor or recipient).</li>
        <li>Add donor records or search for donors by city and blood group.</li>
        <li>Create blood requests for patients and view requests made by others.</li>
      </ul>
    </>
  );
}
