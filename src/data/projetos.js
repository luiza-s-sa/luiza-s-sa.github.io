import Dogs from '../assets/Projeto-Dogs.png';
import Animais from '../assets/Projeto-Animais.png';
import Checklist from '../assets/Projeto-Checklist.png';
import Login from '../assets/Projeto-Login.png';

const projetos = [
  {
    id: '01',
    nome: 'Dogs - Rede Social para Cães',
    descricao:
      'Rede social para pets feita em React, em que os usuários compartilham fotos e interagem entre si. Inclui gerenciamento de estado global, rotas dinâmicas, upload de imagens e interface responsiva, com os dados vindo de uma API REST. Projeto do curso de React da Origamid.',
    tags: [
      'React',
      'JavaScript ES6+',
      'React Router',
      'CSS Modules',
      'REST API',
    ],
    imagem: Dogs,
    imagemAlt: 'Página de login do projeto Dogs',
    linkProjeto: 'https://luiza-s-sa.github.io/dogs/',
    linkGithub: 'https://github.com/luiza-s-sa/dogs',
  },
  {
    id: '02',
    nome: 'Animais Fantásticos',
    descricao:
      'Site interativo feito em JavaScript puro, sem frameworks. Reúne componentes construídos do zero, como modal, tooltip, menu mobile, accordion e navegação por abas, além de animações ao rolar a página e carregamento dinâmico de dados com Fetch. Projeto do curso de JavaScript da Origamid.',
    tags: [
      'JavaScript ES6+',
      'CSS3',
      'CSS Grid',
      'HTML',
      'Fetch API',
      'Webpack',
    ],
    imagem: Animais,
    imagemAlt: 'Página inicial do projeto Animais Fantásticos',
    linkProjeto: 'https://luiza-s-sa.github.io/animais-fantasticos/',
    linkGithub: 'https://github.com/luiza-s-sa/animais-fantasticos',
  },
  {
    id: '03',
    nome: 'Lista de Tarefas',
    descricao:
      'Lista de tarefas feita em JavaScript puro para praticar manipulação do DOM e armazenamento no navegador. Permite adicionar, editar, concluir e remover tarefas, que ficam salvas no localStorage com a data de criação e continuam ali quando a página é recarregada.',
    tags: ['HTML', 'CSS', 'JavaScript', 'DOM', 'localStorage'],
    imagem: Checklist,
    imagemAlt: 'Página inicial do projeto Lista de Tarefas',
    linkProjeto: 'https://luiza-s-sa.github.io/lista-tarefas/',
    linkGithub: 'https://github.com/luiza-s-sa/lista-tarefas',
  },
  {
    id: '04',
    nome: 'Página de Login',
    descricao:
      'Tela de login e cadastro com transição animada: ao alternar entre os formulários, um painel desliza de um lado para o outro e muda de forma. Criada a partir de um tutorial para praticar transições e animações em CSS, com JavaScript só para alternar o estado da tela. É apenas a interface, sem autenticação, e tem layout adaptado para celular.',
    tags: ['HTML', 'CSS', 'JavaScript', 'CSS Animations'],
    imagem: Login,
    imagemAlt: 'Página do projeto Página de Login',
    linkProjeto: 'https://luiza-s-sa.github.io/pagina-login/',
    linkGithub: 'https://github.com/luiza-s-sa/pagina-login',
  },
];

export default projetos;
