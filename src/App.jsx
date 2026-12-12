import React from 'react';
import './App.css';
import { HashRouter, Route, Routes } from 'react-router';
import Home from './Components/Home';
import Header from './Components/Header';
import Footer from './Components/Footer';
import About from './Components/About';
import Projects from './Components/Projects';

const App = () => {
  const [tema, setTema] = React.useState(() => {
    try {
      const scheme = localStorage.getItem('tema');
      return scheme === 'escuro' ? 'escuro' : 'claro';
    } catch (erro) {
      console.error(erro);
      return 'claro';
    }
  });

  React.useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema);
    try {
      localStorage.setItem('tema', tema);
    } catch (erro) {
      console.error(erro);
    }
  }, [tema]);

  return (
    <>
      {/* BrowserRouter substituído pelo HashRouter por compatibilidade no GitHub Pages */}
      <HashRouter>
        <div className="container">
          <Header />
          <main className="mainContainer">
            <div className="content contentRoutes">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre" element={<About />} />
                <Route path="/projetos" element={<Projects />} />
              </Routes>
            </div>
          </main>
          <Footer tema={tema} setTema={setTema} />
        </div>
      </HashRouter>
    </>
  );
};

export default App;
