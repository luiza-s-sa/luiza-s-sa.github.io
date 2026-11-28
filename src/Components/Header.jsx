import React from 'react';
import { Link } from 'react-router';
import Home from './Home';
import About from './About';
import styles from './Header.module.css';
import useMedia from '../Hooks/useMedia';

const Header = () => {
  const mobile = useMedia('(max-width: 40rem)');
  const [mobileMenu, setMobileMenu] = React.useState(false);

  console.log(mobile);

  return (
    <>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          LS
        </Link>

        <nav
          className={`${mobile ? styles.navMobile : styles.nav} ${mobileMenu ? styles.navMobileActive : ''}`}
        >
          <Link
            className={styles.links}
            onClick={() => setMobileMenu(false)}
            to="/sobre"
          >
            Sobre
          </Link>
          <Link
            className={styles.links}
            onClick={() => setMobileMenu(false)}
            to="/projetos"
          >
            Projetos
          </Link>
          <a
            href="https://github.com/luiza-s-sa"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.links}
            onClick={() => setMobileMenu(false)}
          >
            Github
          </a>
          <a
            href="https://www.linkedin.com/in/luizassa/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.links}
            onClick={() => setMobileMenu(false)}
          >
            LinkedIn
          </a>
          <a
            href="https://wa.me/message/222CUARQY7NJL1"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contato}
            onClick={() => setMobileMenu(false)}
          >
            Contato
          </a>
        </nav>
        {mobile && (
          <button
            type="button"
            aria-label="Menu"
            className={`${styles.mobileButton} ${mobileMenu && styles.mobileButtonActive}`}
            onClick={() => setMobileMenu(!mobileMenu)}
          ></button>
        )}
      </header>
    </>
  );
};

export default Header;
