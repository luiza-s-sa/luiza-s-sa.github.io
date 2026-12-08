import React from 'react';
import styles from './Home.module.css';
import { Link } from 'react-router';
import minhaFoto from '../assets/luiza.jpeg';

const Home = () => {
  return (
    <section className={styles.home}>
      <div className={styles.info}>
        <p className="antetitulo">/ Porto Alegre, RS</p>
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
      <div className={styles.fotoContainer}>
        <img
          className={styles.foto}
          src={minhaFoto}
          alt="Foto em preto e branco de Luiza Sá"
        />
      </div>
    </section>
  );
};

export default Home;
