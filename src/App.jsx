import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import FramesToGif from './pages/FramesToGif';
import GifToFrames from './pages/GifToFrames';
import VideoToGif from './pages/VideoToGif';
import GifToVideo from './pages/GifToVideo';
import NotFoundPage from './pages/NotFoundPage';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/video-to-gif" element={<VideoToGif />} />
          <Route path="/frames-to-gif" element={<FramesToGif />} />
          <Route path="/gif-to-frames" element={<GifToFrames />} />
          <Route path="/gif-to-video" element={<GifToVideo />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>© 2026 DotGiffy. Herramientas para tus GIFs por <a href="https://julian-palavecino.netlify.app" target="_blank" rel="noopener noreferrer">Julián Palavecino</a></p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
