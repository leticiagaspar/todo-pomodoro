# Todo + Pomodoro

Aplicação que combina uma lista de tarefas (Todo List) com um temporizador baseado na técnica Pomodoro. O objetivo do projeto é organizar tarefas e auxiliar períodos de foco durante estudo ou trabalho.

## Preview

![Preview da aplicação](./preview-todopomodoro.gif)

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS

---

## Funcionalidades

### Lista de tarefas

- Adicionar tarefas
- Remover tarefas
- Marcar tarefas como concluídas

### Temporizador Pomodoro

- Modo foco (25 minutos)
- Pausa curta (5 minutos)
- Pausa longa (15 minutos)
- Iniciar e pausar o temporizador
- Reiniciar o tempo do modo atual

---

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/leticiagaspar/todo-pomodoro.git
```

### 2. Acessar a pasta do projeto

```bash
cd todo-pomodoro
```

### 3. Instalar as dependências

Utilizando bun:

```bash
bun install
```

### 4. Executar o projeto em ambiente de desenvolvimento

Com bun:

```bash
bun run dev
```

### 5. Abrir no navegador

O projeto estará disponível em:

```
http://localhost:5173
```

---

## Estrutura do projeto

```
src
 ├── components
 │   ├── PomodoroTimer.tsx
 │   ├── TodoInput.tsx
 │   ├── TodoItem.tsx
 │   └── TodoList.tsx
 │
 ├── types
 │   └── Todo.ts
 │
 ├── App.tsx
 ├── main.tsx
 └── index.css
```

---

## Conceitos de React utilizados

### Componentes

A aplicação foi dividida em componentes reutilizáveis:

- PomodoroTimer
- TodoInput
- TodoList
- TodoItem

---

### Props

Props são utilizadas para comunicação entre componentes.

Exemplo:

```tsx
<TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
```

---

### Estado (useState)

O estado da aplicação é utilizado para armazenar:

- a lista de tarefas
- o tempo restante do temporizador
- o modo atual do pomodoro
- o estado do temporizador (executando ou pausado)

---

### useEffect

O hook `useEffect` é utilizado no temporizador para controlar o `setInterval`, responsável por reduzir o tempo restante a cada segundo.

---

### Manipulação de eventos

A aplicação utiliza eventos como:

- `onClick`
- `onChange`
- `onKeyDown`

Esses eventos permitem interações como adicionar tarefas, marcar como concluída ou controlar o temporizador.

---

## Estilização

A interface foi construída utilizando Tailwind CSS.
