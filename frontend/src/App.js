import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './components/Login';
import Generator from './components/Generator';


export default function() {
  return (
     <BrowserRouter>
        <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/Generator' element={<Generator />} />
        </Routes>
     </BrowserRouter>
  )
}
