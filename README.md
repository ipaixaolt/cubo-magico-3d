# Cubo Mágico 3D

Projeto de estudo que implementa um **Cubo Mágico 3D** utilizando **Vite.js**, **Three.js** e **JavaScript**.

O foco do projeto **não é modelagem 3D**, mas sim **treinar programação**, organização de código e **abstração**, usando um objeto que faz parte dos meus interesses pessoais como base para o aprendizado.

---

## Objetivos do Projeto

- Praticar **lógica de programação** e organização de código em JavaScript  
- Trabalhar com **estruturas de dados** e **composição de objetos**  
- Exercitar **abstração** e **separação de responsabilidades**  
- Explorar a API do Three.js como ferramenta, não como fim  
- Construir algo visual e interativo enquanto evoluo como programadora  

O 3D aqui é usado apenas como meio para exercitar programação e tornar o projeto mais visual e imersivo.

---

## Funcionalidades Atuais

- Renderização de um cubo mágico 3x3x3  
- Cores corretas para cada face do cubo  
- Estrutura modular para criação das peças
- Rotação de câmera para visualização do cubo  
  - A rotação é desativada quando a interação ocorre diretamente sobre o cubo, para evitar possíveis conflitos entre controle de câmera e manipulação do objeto
---

## Tecnologias Utilizadas

- **JavaScript**
- **Three.js**
- **Vite.js**
- **HTML5**
- **CSS**

---

## Estrutura do Projeto

```text
cubo-magico-3d/
├── dist/                 # Build gerado pelo Vite
├── node_modules/         # Dependências
├── public/               # Arquivos públicos
├── src/
│   ├── controls/         # Controles e interação do usuário
│   │   ├── cameraControls.js
│   │   └── interactionControls.js
│   ├── rubiksCube/       # Lógica e abstrações do cubo mágico
│   │   └── cube.js
│   ├── scene/            # Configuração da cena 3D
│   │   ├── camera.js
│   │   ├── renderer.js
│   │   └── setupScene.js
│   ├── main.js           # Ponto de entrada da aplicação
│   └── style.css
├── index.html
├── eslint.config.js
├── package.json
├── package-lock.json
└── .gitignore
```
