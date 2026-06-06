# ⚛️ Exercícios React + Vite

Este repositório foi estruturado para compilar e organizar a resolução de uma série de exercícios práticos em **React**. O projeto utiliza o **Vite** como ferramenta de empacotamento (bundler), proporcionando um ambiente de desenvolvimento extremamente rápido com atualizações em tempo real (Hot Module Replacement).

---

## 🛠️ Tecnologias e Dependências

O ecossistema do projeto é baseado nas seguintes ferramentas mapeadas no manifesto de pacotes:

* **React (v18.2.0):** Biblioteca principal para a construção das interfaces baseadas em componentes.
* **React DOM (v18.2.0):** Responsável por injetar e sincronizar a árvore de componentes do React no ambiente do navegador.
* **Vite (v5.1.4):** Servidor de desenvolvimento e bundler focado em altíssima performance.
* **@vitejs/plugin-react (v4.2.1):** Plugin oficial que adiciona suporte ao Fast Refresh e compilação do JSX através do Babel.

---

## 📂 Estrutura Arquitetural Básica

O ponto de entrada da aplicação segue o padrão SPA (Single Page Application):

```text
├── index.html          # Ponto de entrada HTML onde o React é injetado
├── package.json        # Manifesto de dependências e scripts do projeto
├── package-lock.json   # Histórico estrito do grafo de módulos instalado
├── vite.config.js      # Configuração dos plugins do Vite
└── src/                # Diretório contendo os códigos-fonte (JSX e CSS)
