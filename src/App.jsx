import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useState } from 'react'
import HomePage from './pages/HomePage'
import './App.css'

function App() {
  return (
    <>
    <BrowserRouter>
      {/* Navbar */}
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        {/* Page */}
      </Routes>
      {/* Footer */}
    </BrowserRouter>
    </>
  )
}

export default App
