import React from 'react';
import styles from './About.module.css';
import Head from './Head';

const About = () => {
  return (
    <section className={styles.containerAbout}>
      <Head title="Sobre - " />
      <div className={styles.about}>
        <p className="antetitulo">/ Sobre</p>
        <h1 className="titulo">Olá!</h1>
        <p className={styles.intro}>
          Me chamo Luiza, moro em Porto Alegre e estou em transição de carreira
          para o desenvolvimento front-end.
        </p>
        <div className={`${styles.apresentacao} texto`}>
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
            Desde então, fiz cursos e venho estudando CSS, JavaScript,
            TypeScript e React. Sigo buscando aprender e aprofundar meus
            conhecimentos e desenvolvendo projetos para colocar tudo em prática.
          </p>
        </div>
        <a
          href="https://wa.me/message/222CUARQY7NJL1"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnConversar}
        >
          Vamos conversar?
        </a>
      </div>
      <aside className={styles.infos}>
        <section>
          <h2 className={`${styles.tituloInfos} antetitulo`}>/ Profissional</h2>
          <ul className="texto">
            <li className={styles.item}>
              Coordenação de Implementação BIM, Migra BIM{' '}
              <span>2021 - atual</span>
            </li>
            <li className={styles.item}>
              Projetos pessoais em programação <span>em andamento</span>
            </li>
          </ul>
        </section>
        <section>
          <h2 className={`${styles.tituloInfos} antetitulo`}>/ Formação</h2>
          <ul className="texto">
            <li className={styles.item}>
              Arquitetura e Urbanismo, UFRGS <span>2012 - 2018</span>
            </li>
            <li className={styles.item}>
              Bachelor in Architecture, BME <span>2015 - 2016</span>
            </li>
          </ul>
        </section>
        <section>
          <h2 className={`${styles.tituloInfos} antetitulo`}>/ Cursos</h2>
          <ul className="texto">
            <li className={styles.item}>
              HTML, CSS, JavaScript <span>Hora de Codar</span>
            </li>
            <li className={styles.item}>
              JavaScript Completo ES6 <span>Origamid</span>
            </li>
            <li className={styles.item}>
              React Completo <span>Origamid</span>
            </li>
          </ul>
        </section>
        <section>
          <h2 className={`${styles.tituloInfos} antetitulo`}>/ Tecnologias</h2>
          <ul className={styles.tags}>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>TypeScript</li>
            <li>Git</li>
            <li>Github</li>
          </ul>
        </section>
      </aside>
    </section>
  );
};

export default About;
