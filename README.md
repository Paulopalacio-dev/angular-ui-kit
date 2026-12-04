# angular-ui-kit

Workspace Angular (v22, TypeScript `strict`) contendo uma biblioteca de componentes reutilizáveis (`ui-kit`) e uma aplicação de demonstração (`demo`), com Storybook, ESLint, Prettier, Vitest e CI via GitHub Actions.

## Decisões de Arquitetura & Design

- **Biblioteca + Demo no mesmo workspace**: `demo` consome `ui-kit` a partir do build compilado (`dist/ui-kit` via `paths` no `tsconfig.json`), validando a API pública real (`public-api.ts`) antes de qualquer publicação.
- **Arquitetura Modular (`demo`)**: o app de demonstração segue o modelo de _feature modules_ (`src/modules/{feature}`), diretórios de página co-localizados (`pages/{page}`), separação explícita de estado de UI (`ShowcaseUiStore` com Signals e `reset()`) e imports entre módulos restritos ao barrel público (`index.ts`), validados por regra de ESLint.
- **Direção Visual — _Swiss Editorial Utilitarian_**: paleta em papel quente (`#F6F4EF`), tinta profunda (`#141413`) e destaque vermelhão (`#D9411E`), tipografia combinando `Fraunces` (display), `Plus Jakarta Sans` (UI) e `JetBrains Mono` (metadados), e botões táteis com sombra deslocada de `2px` controlada exclusivamente por CSS Custom Properties (`tokens.css`).
- **Testes rápidos com Vitest**: usa o builder nativo `@angular/build:unit-test` com Vitest + jsdom, sem dependência de browser headless no CI.

## Pré-requisitos

- **Node.js** 22+ ou 24 LTS
- **npm** 10+

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Compilar a biblioteca ui-kit (necessário antes de rodar o demo pela primeira vez)
npm run build:lib

# 3. Subir o app de demonstração (http://localhost:4200)
npm start

# 4. Subir o Storybook da biblioteca ui-kit (http://localhost:6006)
npm run storybook
```

> **Dica de desenvolvimento**: ao editar componentes em `projects/ui-kit`, rode `npm run watch:lib` em um terminal paralelo para recompilar a biblioteca automaticamente enquanto o `demo` recarrega.

## Estrutura de Pastas

```text
angular-ui-kit/
├── .github/
│   └── workflows/
│       └── ci.yml                       # Pipeline de CI (lint, format, build, test) a cada push
├── projects/
│   ├── ui-kit/                          # Biblioteca de componentes (prefixo "uk")
│   │   ├── .storybook/                  # Configuração do Storybook 11 (docs + a11y)
│   │   └── src/
│   │       ├── public-api.ts            # Único ponto de entrada público da biblioteca
│   │       └── lib/
│   │           ├── tokens/
│   │           │   └── tokens.css       # Design tokens (CSS Custom Properties)
│   │           └── components/
│   │               └── button/          # Componente de exemplo co-localizado
│   │                   ├── button.component.ts
│   │                   ├── button.component.html
│   │                   ├── button.component.css
│   │                   ├── button.component.spec.ts
│   │                   ├── button.stories.ts
│   │                   ├── button.types.ts
│   │                   └── index.ts
│   └── demo/                            # App de demonstração (prefixo "demo")
│       └── src/
│           ├── app/                     # Shell fino e tabela de rotas
│           ├── modules/
│           │   └── showcase/            # Feature module com barrel público e README
│           │       ├── index.ts
│           │       ├── README.md
│           │       ├── pages/
│           │       │   └── button-specimen/  # Página como diretório + estilos co-localizados
│           │       ├── stores/          # Estado de UI (Signals)
│           │       └── types/
│           └── shared/                  # Blocos compartilhados (promovidos quando há 2+ módulos)
├── angular.json                         # Configuração dos projetos e targets do Storybook
├── eslint.config.mjs                    # ESLint flat config (TS, Angular, a11y, boundaries, Prettier)
├── .prettierrc                          # Regras de formatação do Prettier
├── tsconfig.json                        # TypeScript strict + strictTemplates + path aliases
└── package.json                         # Scripts do workspace
```

## Comandos Disponíveis

| Comando                   | Descrição                                                                    |
| ------------------------- | ---------------------------------------------------------------------------- |
| `npm start`               | Inicia o servidor de desenvolvimento do app `demo` (`http://localhost:4200`) |
| `npm run build`           | Compila a biblioteca `ui-kit` e depois o app `demo`                          |
| `npm run build:lib`       | Compila apenas a biblioteca `ui-kit` para `dist/ui-kit`                      |
| `npm run build:demo`      | Compila apenas o app `demo` para `dist/demo`                                 |
| `npm run watch:lib`       | Compila `ui-kit` em modo watch para desenvolvimento integrado                |
| `npm test`                | Executa testes unitários (Vitest) de `ui-kit` e `demo` em modo single-run    |
| `npm run test:lib`        | Executa testes unitários apenas da biblioteca `ui-kit`                       |
| `npm run test:demo`       | Executa testes unitários apenas do app `demo`                                |
| `npm run lint`            | Executa ESLint em todo o workspace (TS, HTML e acessibilidade)               |
| `npm run lint:fix`        | Executa ESLint aplicando correções automáticas                               |
| `npm run format`          | Formata todos os arquivos com Prettier                                       |
| `npm run format:check`    | Valida formatação Prettier sem alterar arquivos                              |
| `npm run storybook`       | Inicia o Storybook da biblioteca `ui-kit` na porta `6006`                    |
| `npm run build-storybook` | Gera o build estático do Storybook em `storybook-static/`                    |
