import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Register from './components/Register.jsx';
import { BrowserRouter, Router, Routes, Route} from 'react-router-dom';

function App() {
  

  return (
    <BrowserRouter>
   

   <Routes>
    <Route path="/" element={< Register/> } />


   </Routes>
   
  
  </BrowserRouter>
    
  
  )
}

export default App
