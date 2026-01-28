import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { FaHome, FaInfoCircle } from 'react-icons/fa';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import See_All_Items from './pages/See_All_Items';


function App() {
  return (
    <Router>
     

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/Signup" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/see-all-items" element={<See_All_Items />} />


      </Routes>
    </Router>
  );
}

export default App;
