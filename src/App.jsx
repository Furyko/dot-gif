import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useState } from 'react'
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage'
import VideoToGif from './pages/VideoToGif'
import FramesToGif from './pages/FramesToGif';
import GifToFrames from './pages/GifToFrames';
import NotFoundPage from './pages/NotFoundPage';
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/video-to-gif' element={<VideoToGif/>}/>
          <Route path='/frames-to-gif' element={<FramesToGif/>}/>
          <Route path='/gif-to-frames' element={<GifToFrames/>}/>
          <Route path='*' element={<NotFoundPage/>}/>
        </Routes>
        {/* Footer */}
      </BrowserRouter>
    </>
  )
}

export default App
