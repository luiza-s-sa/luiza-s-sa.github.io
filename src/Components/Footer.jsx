import React from 'react';
import styles from './Footer.module.css';

const Footer = ({ tema, setTema }) => {
  console.log(tema);

  function handleClick() {
    setTema(!tema);
  }

  return (
    <footer className={`${styles.footer} content`}>
      <div>© 2026 Luiza Sá</div>
      {tema === 'claro' ? (
        <button onClick={handleClick}>Tema Escuro</button>
      ) : (
        <button onClick={handleClick}>Tema Claro</button>
      )}
    </footer>
  );
};

export default Footer;
