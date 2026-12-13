import React from 'react';
import Head from './Head';
import styles from './Projects.module.css';
import projetos from '../data/projetos';

const Projects = () => {
  return (
    <section className={styles.containerProjects}>
      <Head title="Projetos - " />
      <header>
        <p className="antetitulo">/ Projetos</p>
        <h1 className="titulo">Projetos</h1>
        <p className="texto">
          Alguns projetos em que coloquei em prática o que venho estudando.
        </p>
      </header>
      <ul className={styles.projetos}>
        {projetos.map((projeto) => (
          <li key={projeto.id} className={styles.projeto}>
            <img src={projeto.imagem} alt={projeto.imagemAlt} />
            <div className={styles.projetoInfo}>
              <span aria-hidden="true" className={styles.codigo}>
                {projeto.id}
              </span>
              <h2 className={styles.nomeProjeto}>{projeto.nome}</h2>
              <h3 className="antetitulo">/ Sobre</h3>
              <p className={styles.descricao}>{projeto.descricao}</p>
              <ul className="tags" aria-label="tecnologias utilizadas">
                {projeto.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className={styles.links}>
                <a
                  href={projeto.linkProjeto}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  aria-label={`Ver projeto ${projeto.nome}`}
                >
                  Ver Projeto <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={projeto.linkGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.btnGithub} btn`}
                  aria-label={`Código no Github do projeto ${projeto.nome}`}
                >
                  Código no GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Projects;
