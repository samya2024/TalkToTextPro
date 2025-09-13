
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './component/login';
import './style/Login.css';
import Dashboard from './component/Dashboard';
import './style/Dashboard.css';
import SignUp from './component/SignUp';
import './style/Signup.css';  
import Document from './component/Document';
import './style/Document.css';



const App = () => {
  return (
   <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/document" element={<Document />} />
      </Routes>
    </Router> 
    
  
  );
};

export default App;
