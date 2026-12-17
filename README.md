# NSIST Website

Website oficial do **NSIST**, desenvolvido com **React**, **TypeScript** e **Vite** (com integração **Tauri** preparada no repositório).

## Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+ recomendado)
- `npm`

## Instalação

```bash
npm install
```

## Executar em desenvolvimento

```bash
npm run dev
```

Abre o endereço local indicado no terminal (por norma `http://localhost:5173`).

## Compilar (Build)

```bash
npm run build
```

Este comando corre a verificação de tipos (`tsc -b`) e gera os ficheiros de produção na pasta `dist/` via `vite build`.

Para pré-visualizar o build de produção localmente:

```bash
npm run preview
```

## Testar / Lint

Para verificar erros de lint e boas práticas com o `oxlint`:

```bash
npm run lint
```
