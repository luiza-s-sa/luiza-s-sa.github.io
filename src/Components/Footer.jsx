import React from 'react';
import styles from './Footer.module.css';
import Sun from '../assets/sun.svg?react';
import Moon from '../assets/moon.svg?react';

const Footer = ({ tema, setTema }) => {
  function handleClick() {
    setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'));
  }

  return (
    <footer className={`${styles.footer} content`}>
      <div>© 2026 Luiza Sá</div>
      <button className={styles.btn} onClick={handleClick}>
        {tema === 'claro' ? (
          <>
            <Moon aria-hidden="true" className={styles.icone} /> Tema Escuro
          </>
        ) : (
          <>
            <Sun aria-hidden="true" className={styles.icone} /> Tema Claro
          </>
        )}
      </button>
    </footer>
  );
};

export default Footer;
