import React from 'react';
import { Link } from 'react-router';
import styles from './About.module.css';

const About = () => {
  return (
    <section>
      <div>
        <h2 className="antetitulo">/ Sobre</h2>
        <h1 className="titulo">Olá!</h1>
        <p className={styles.descricao}>
          Me chamo Luiza, moro em Porto Alegre, tenho 35 anos e estou em
          transição de carreira para o desenvolvimento front-end.
        </p>
        <p className="texto">
          {' '}
          Sou formada em Arquitetura e foi através dela que tive meu primeiro
          contato com a programação. Ao trabalhar no desenvolvimento de
          templates para escritórios de arquitetura, comecei a editar alguns
          códigos e aquilo despertou meu interesse! Percebi que queria explorar
          mais a área. Comecei a estudar algumas linguagens, inicialmente
          Python, pensando em aplicar a programação à arquitetura. Mas quando
          conheci o front-end e percebi que poderia unir a lógica da programação
          ao design, meu interesse aumentou. Desde então, fiz cursos e venho
          estudando CSS, JavaScript e React. Sigo buscando aprender e aprofundar
          meus conhecimentos e desenvolvendo projetos para colocar tudo em
          prática.
        </p>
        <a
          href="https://wa.me/message/222CUARQY7NJL1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Vamos conversar?
        </a>
      </div>
    </section>
  );
};

export default About;
