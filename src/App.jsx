import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Comodo from './pages/Comodo';
import './style.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/comodo/:comodoKey" element={<Comodo />} />
      </Routes>
    </Router>
  );
}

export default App;
