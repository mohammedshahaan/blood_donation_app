import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddDonor from "./pages/AddDonor";
import SearchDonor from "./pages/SearchDonor";
import CreateRequest from "./pages/CreateRequest";
import ViewRequests from "./pages/ViewRequests";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/add-donor" element={
            <ProtectedRoute>
              <AddDonor />
            </ProtectedRoute>
          } />

          <Route path="/search" element={<SearchDonor />} />

          <Route path="/create-request" element={
            <ProtectedRoute>
              <CreateRequest />
            </ProtectedRoute>
          } />

          <Route path="/requests" element={<ViewRequests />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
