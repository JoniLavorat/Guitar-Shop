# GuitarShop

## 1. Visão Geral

O projeto GuitarShop é uma aplicação web estática de comércio eletrônico focada na apresentação e comercialização de guitarras e acessórios musicais. O objetivo principal é demonstrar, de forma funcional e visualmente atrativa, como uma loja digital pode organizar produtos, destacar ofertas e proporcionar uma experiência de navegação intuitiva e acessível.

Do ponto de vista acadêmico, este projeto pode ser entendido como uma implementação de uma interface de comércio eletrônico (e-commerce), integrando princípios de design de interfaces, usabilidade, acessibilidade digital, arquitetura da informação e experiência do utilizador (UX). A solução foi desenvolvida com tecnologias front-end fundamentais, como HTML, CSS e JavaScript, permitindo a compreensão dos conceitos essenciais de desenvolvimento web sem depender de frameworks complexos.

---

## 2. Contextualização e Fundamentação Teórica

### 2.1 E-commerce e comportamento do consumidor

O comércio eletrónico representa uma evolução do modelo tradicional de venda, deslocando a interação comercial para um ambiente digital. Nesse contexto, o sucesso de uma plataforma depende não apenas da qualidade dos produtos, mas também da organização visual, da clareza da navegação, da confiança transmitida ao utilizador e da capacidade de conduzir a ação de compra.

Na prática, um site de e-commerce eficaz combina:

- comunicação clara dos produtos;
- hierarquia visual bem definida;
- apresentação de preços e detalhes relevantes;
- feedback interativo em ações do utilizador;
- design responsivo para diferentes dispositivos;
- acessibilidade para garantir inclusão digital.

### 2.2 Usabilidade e experiência do utilizador

A usabilidade está diretamente ligada à capacidade do sistema de ser aprendido, utilizado de forma eficiente e agradável. Em aplicações como esta, a organização dos elementos da interface influencia a rapidez com que o visitante compreende o que é oferecido e como pode agir.

Aspectos relevantes no projeto:

- navegação simples e direta;
- estrutura de conteúdo bem organizada;
- botões de ação com linguagem clara;
- apresentação de produtos em blocos visuais;
- feedback em interações como compra e zoom de imagem.

### 2.3 Acessibilidade web

A acessibilidade é um princípio essencial do desenvolvimento web contemporâneo. A interface considera elementos do WAI-ARIA e boas práticas de semântica HTML para melhorar a utilização por pessoas que dependem de leitores de ecrã, navegação por teclado ou tecnologias assistivas.

No código, isso é observado por meio de:

- uso de landmarks como header, nav, main e footer;
- links de salto para o conteúdo principal;
- atributos aria-label e aria-expanded;
- controle de foco em elementos interativos;
- mensagens de erro e feedback acessíveis em formulários.

### 2.4 Arquitetura da informação

A arquitetura da informação refere-se à organização e estruturação do conteúdo para permitir que o utilizador encontre rapidamente o que procura. Neste projeto, a loja organiza-se em categorias como:

- guitarras;
- acessórios;
- newsletter/contacto;
- navegação principal.

Essa organização facilita a compreensão do catálogo e melhora a eficiência da navegação, reduzindo a carga cognitiva do utilizador.

---

## 3. Objetivos do Projeto

### Objetivo geral
Discutir e aplicar os princípios de desenvolvimento front-end em um projeto de comércio digital, criando uma loja de produtos musicais com foco em apresentação, acessibilidade e usabilidade.

### Objetivos específicos

- apresentar produtos em uma interface visualmente organizada;
- desenvolver um catálogo com categorias e descrições;
- permitir interação básica com os elementos da página;
- aplicar boas práticas de acessibilidade e semântica HTML;
- demonstrar a lógica de front-end com JavaScript para melhorar a experiência do utilizador;
- criar um protótipo funcional de loja digital para fins acadêmicos e de demonstração.

---

## 4. Funcionalidades Implementadas

O sistema apresenta as seguintes funcionalidades principais:

### 4.1 Navegação principal
O menu de navegação permite ir diretamente para as seções principais da página, como guitarras, acessórios e contacto.

### 4.2 Catálogo de produtos
Cada produto é exibido em um cartão com:

- imagem;
- nome;
- preço;
- botão de compra.

### 4.3 Modal de confirmação de compra
Ao clicar em um botão de compra, surge um modal que informa que o item foi adicionado ao carrinho. Essa interação simula uma confirmação de ação, reforçando o feedback visual para o utilizador.

### 4.4 Zoom de imagem
Quando o utilizador clica na imagem do produto, a interface apresenta uma ampliação visual do item selecionado, melhorando a percepção do detalhe do produto.

### 4.5 Formulário de newsletter
O formulário de contacto/newsletter inclui validação de e-mail e feedback de erro para melhorar a qualidade da interação.

### 4.6 Acessibilidade e teclado
A página incorpora elementos importantes de acessibilidade, como:

- botão de navegação com aria-expanded;
- foco controlado em modais;
- uso de labels para entradas de formulários;
- leitura de erros com aria-live.

---

## 5. Tecnologias Utilizadas

### Front-end
- HTML5: estrutura semântica dos elementos da interface.
- CSS3: estilização visual, layout responsivo e design do website.
- JavaScript: interatividade, modais, foco, zoom e manipulação do DOM.

### Conceitos aplicados
- semântica HTML;
- design responsivo;
- UX/UI;
- interação cliente-servidor em nível front-end;
- acessibilidade web;
- programação orientada a eventos.

---

## 6. Estrutura do Projeto

```text
GuitarShop/
├── HTML/
│   └── index.html
├── CSS/
│   └── styles.css
├── JS/
│   └── guitar.js
├── images/
├── README.md
└── ... arquivos de imagem do projeto
```

### Explicação da estrutura

- HTML/: armazena a estrutura principal da página.
- CSS/: define a identidade visual e a responsividade.
- JS/: contém a lógica de interação e comportamento dinâmico.
- images/: reúne ativos visuais do projeto.
- README.md: documentação do projeto.

---

## 7. Arquitetura da Solução

A arquitetura do projeto é simples e didática, adequada ao nível acadêmico e pedagógico. A interface é construída de forma estática, com separação clara entre:

- estrutura (HTML);
- apresentação (CSS);
- comportamento (JavaScript).

Essa abordagem é conhecida como arquitetura front-end clássica e segue o princípio de separação de responsabilidades, essencial em desenvolvimento web. Essa divisão favorece:

- manutenção do código;
- reutilização de estilos e scripts;
- organização do projeto;
- compreensão didática do processo de desenvolvimento.

---

## 8. Processo de Desenvolvimento e Pensamento Acadêmico

O projeto pode ser analisado sob uma perspectiva de desenvolvimento centrada no utilizador. A lógica de implementação considera que um sistema digital não é apenas um conjunto de elementos visuais, mas uma experiência que deve ser eficiente, funcional e inclusiva.

Em termos acadêmicos, o projeto reúne elementos de:

- design de interfaces;
- engenharia de software front-end;
- usabilidade;
- acessibilidade digital;
- arquitetura da informação;
- comunicação visual.

Essa combinação evidencia que o produto final não é apenas estético, mas também técnico e funcional.

---

## 9. Como Executar o Projeto

### Opção 1: abertura direta
Abra o arquivo HTML principal em um navegador:

```text
HTML/index.html
```

### Opção 2: servidor local
Para uma execução mais próxima de um ambiente web real, pode-se utilizar um servidor local simples:

```bash
cd /Users/joni/Documents/guitarshop
python3 -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000/HTML/
```

### Opção 3: VS Code Live Server
Se estiver usando o VS Code, basta abrir a pasta do projeto e iniciar o Live Server para visualizar a página em tempo real.

---

## 10. Possíveis Melhorias Futuras

Como projeto acadêmico e de protótipo, há diversas extensões possíveis:

- integração com banco de dados para gestão de produtos;
- sistema de carrinho de compras real;
- autenticação de utilizadores;
- filtros por categoria, marca ou faixa de preço;
- pagamento online;
- painel administrativo;
- catálogo dinâmico com dados em JSON ou API REST;
- internacionalização (português, inglês, espanhol);
- testes automatizados de interface.

Essas evoluções transformariam a aplicação de um protótipo estático em um sistema completo de e-commerce.

---

## 11. Conclusão

O GuitarShop representa uma aplicação front-end simples, porém relevante em termos pedagógicos e acadêmicos. A solução demonstra como conceitos fundamentais de web design, usabilidade e acessibilidade podem ser aplicados na criação de uma experiência de compra digital coesa e funcional.

Além disso, o projeto reforça a importância da organização estrutural e da clareza na comunicação visual, elementos centrais para o sucesso de qualquer interface de comércio eletrônico.

---

## 12. Autor

Projeto desenvolvido para demonstração e estudo de desenvolvimento web front-end, com foco em interfaces de comércio eletrônico, acessibilidade e experiência do utilizador.

Se desejar, posso também criar uma versão mais profissional, mais curta, ou uma README voltada para portfólio, GitHub e apresentação acadêmica.
