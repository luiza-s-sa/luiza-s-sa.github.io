import React from 'react';
import styles from './Home.module.css';
import { Link } from 'react-router';
import minhaFoto from '../assets/luiza.jpeg';

const Home = () => {
  return (
    <section className={styles.home}>
      <div>
        <h2 className="antetitulo">/ Porto Alegre, RS</h2>
        <h1 className="titulo">Luiza Sá</h1>
        <p className={`${styles.descricao} texto`}>
          Desenvolvedora front-end com formação em Arquitetura.
        </p>
        <div className={styles.links}>
          <Link className="btn" to="/projetos">
            Ver projetos
          </Link>
          <Link className={styles.sobreBtn} to="/sobre">
            Sobre mim
          </Link>
        </div>
      </div>
      <div>
        <img className={styles.foto} src={minhaFoto} alt="Luiza Sá" />
      </div>
    </section>
  );
};

export default Home;
