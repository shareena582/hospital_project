import {Routes,Route} from 'react-router-dom';

import Login from './pages/Login';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard'
import React, { useState } from "react";
import Register from './pages/Register';
import Home from "./pages/Home";


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/login' element={<Login/>} />
      <Route path='/doctor' element={<DoctorDashboard/>} />
      <Route path='/patient' element={<PatientDashboard/>} />
      <Route path='/register' element={<Register/>} />
    </Routes>
  )
}

export default App;
