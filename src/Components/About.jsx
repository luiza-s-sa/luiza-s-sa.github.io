import React from 'react';
import { Link } from 'react-router';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={styles.about}>
      <div className={styles.apresentacao}>
        <h2 className="antetitulo">/ Sobre</h2>
        <h1 className="titulo">Olá!</h1>
        <p className={styles.descricao}>
          Me chamo Luiza, moro em Porto Alegre, tenho 35 anos e estou em
          transição de carreira para o desenvolvimento front-end.
        </p>
        <p className="texto">
          <p>
            Sou formada em Arquitetura e foi através dela que tive meu primeiro
            contato com a programação. Ao trabalhar no desenvolvimento de
            templates para escritórios de arquitetura, comecei a editar alguns
            códigos e aquilo despertou meu interesse! Percebi que queria
            explorar mais a área.
          </p>
          <p>
            Comecei a estudar algumas linguagens, inicialmente Python, pensando
            em aplicar a programação à arquitetura. Mas quando conheci o
            front-end e percebi que poderia unir a lógica da programação ao
            design, meu interesse aumentou.
          </p>
          <p>
            Desde então, fiz cursos e venho estudando CSS, JavaScript e React.
            Sigo buscando aprender e aprofundar meus conhecimentos e
            desenvolvendo projetos para colocar tudo em prática.
          </p>
        </p>
        <a
          href="https://wa.me/message/222CUARQY7NJL1"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.vamosConversar}
        >
          Vamos conversar?
        </a>
      </div>
      <div className={styles.dados}>
        <div>
          <h2 className="antetitulo">/ Profissional</h2>
          <ul>
            <li>
              Coordenação de Implementação BIM, Migra BIM{' '}
              <span>2021 - atual</span>
            </li>
            <li>
              Projetos pessoais em programação <span>em andamento</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="antetitulo">/ Formação</h2>
          <ul>
            <li>
              Arquitetura e Urbanismo, UFRGS <span>2012 - 2018</span>
            </li>
            <li>
              Bachelor of Architecure, BME <span>2015 - 2016</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
