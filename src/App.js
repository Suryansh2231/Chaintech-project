import React from "react";
import {  Routes, Route } from "react-router-dom";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import Account from "./components/Account";
import './App.css'

function App() {
  return (
        <Routes>
          <Route path="/" element={<SignUp />} />
          <Route path="/signIn" element={<SignIn />} />
          <Route path="/account" element={<Account />} />
        </Routes>
  );
}

export default App;
