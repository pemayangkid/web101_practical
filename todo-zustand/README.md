# Todo List Application with Zustand

> A simple React todo app demonstrating Zustand for state management, with full CRUD operations and localStorage persistence.

---

## Project Overview

This application builds a functional Todo List using React and Zustand as a lightweight alternative to prop drilling or complex Context API setups. It covers creating a centralized store, consuming state in components, performing state mutations via actions, and persisting data across page refreshes using Zustand's `persist` middleware.

---

## Technology Stack

| Category | Technology |
|---|---|
| **Framework** | React (via Vite) |
| **Language** | JavaScript (JSX) |
| **State Management** | Zustand |
| **Bundler** | Vite |
| **Persistence** | Zustand `persist` middleware (localStorage) |

---

## Setup Instructions

### 1. Create a new React project with Vite
npx create-vite@latest todo-zustand
cd todo-zustand

### 2. Install Zustand
npm install zustand

### 3. Start the development server
npm run dev

### 4. Open in your browser
http://localhost:5173

---

## Application Structure
src/
├── components/
│   ├── TodoInput.jsx      # Input field for adding new todos
│   ├── TodoItem.jsx       # Individual todo item with toggle and delete
│   └── TodoList.jsx       # Renders the full list of todos
├── store/
│   └── todoStore.js       # Zustand store — state and all actions
├── App.js                 # Root component, assembles the UI
└── index.js               # Entry point

---

## Key Components & Files

### `src/store/todoStore.js`
**Purpose:** The single source of truth for all todo state and logic.  
**Created with:** Zustand's `create` function and `persist` middleware for localStorage sync.  
**State:**
- `todos` — array of todo objects, each with `id`, `text`, and `completed`

**Actions:**

| Action | Description |
|---|---|
| `addTodo(text)` | Creates a new todo with the given text and appends it to the list |
| `toggleTodo(id)` | Flips the `completed` status of a todo by ID |
| `removeTodo(id)` | Deletes a todo by ID |
| `clearCompleted()` | Removes all todos marked as completed |

### `src/components/TodoInput.jsx`
**Purpose:** Input field and submit button for adding new todos.  
**Consumes:** `addTodo` action from `useTodoStore`.

### `src/components/TodoItem.jsx`
**Purpose:** Renders a single todo with a checkbox (toggle) and delete button.  
**Consumes:** `toggleTodo` and `removeTodo` actions from `useTodoStore`.

### `src/components/TodoList.jsx`
**Purpose:** Maps over the `todos` array and renders a `TodoItem` for each, plus a "Clear Completed" button.  
**Consumes:** `todos` state, `clearCompleted` action from `useTodoStore`.

### `src/App.js`
**Purpose:** Root component that composes `TodoInput` and `TodoList` into the final UI.

---

## Features Implemented

- **Add Todos:** Type a task and submit to add it to the list via `addTodo`.
- **Toggle Completion:** Click a checkbox to mark a todo complete or incomplete via `toggleTodo`.
- **Delete Todos:** Remove individual todos with a delete button via `removeTodo`.
- **Clear Completed:** Remove all completed todos at once via `clearCompleted`.
- **Persistent Storage:** Zustand's `persist` middleware saves the `todos` array to `localStorage` automatically — state survives page refreshes.
- **Selective Re-renders:** Each component subscribes only to the slice of state it needs, minimising unnecessary re-renders.

---

## How Zustand Works

### 1. Store Creation
A central store is created using Zustand's `create` function. It holds both state values and the actions (functions) that modify them — all in one place.

```js
import { create } from 'zustand';

const useTodoStore = create((set) => ({
  todos: [],
  addTodo: (text) => set((state) => ({ ... })),
}));
```

### 2. State Access in Components
Components subscribe to only the specific piece of state they need using a selector:

```js
const todos = useTodoStore((state) => state.todos);
const addTodo = useTodoStore((state) => state.addTodo);
```

This means a component only re-renders when *its subscribed slice* of state changes.

### 3. State Updates
Actions call Zustand's `set` function to produce the next state immutably. No reducers, no dispatch — just a function call:

```js
toggleTodo: (id) =>
  set((state) => ({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ),
  })),
```

### 4. Persistence
The `persist` middleware wraps the store and automatically syncs state to `localStorage`. On page load, stored state is rehydrated without any extra setup:

```js
import { persist } from 'zustand/middleware';

const useTodoStore = create(
  persist(
    (set) => ({ ... }),
    { name: 'todo-storage' }
  )
);
```

---

## Zustand vs Other Approaches

| Feature | Prop Drilling | Context API | Zustand |
|---|---|---|---|
| Boilerplate | Low (but messy) | Medium | Minimal |
| Re-render control | None | Limited | Selective |
| Middleware (persist) | ✗ | ✗ | ✓ |
| DevTools support | ✗ | ✗ | ✓ |
| Scales well | ✗ | Limited | ✓ |

---

## Resources

- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Zustand persist middleware](https://docs.pmnd.rs/zustand/integrations/persisting-store-data)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Docs — Hooks](https://react.dev/reference/react)
