import React from 'react';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import Home from './Components/Home';
import Header from './Components/Header';
import Footer from './Components/Footer';
import About from './Components/About';
import Projects from './Components/Projects';

const App = () => {
  const [tema, setTema] = React.useState(() => {
    return (window.localStorage.getItem('tema') ??
      window.matchMedia('(prefers-color-scheme: dark)').matches)
      ? 'escuro'
      : 'claro';
  });

  return (
    <div>
      <BrowserRouter>
        <div className="container">
          <Header />
          <main className="mainContainer">
            <div className="content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre" element={<About />} />
                <Route path="/projetos" element={<Projects />} />
              </Routes>
            </div>
          </main>
          <Footer tema={tema} setTema={setTema} />
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
