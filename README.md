

# TaskFlow

A responsive task management application built with **React, TypeScript, Zustand, and Tailwind CSS**.

TaskFlow is a frontend portfolio project focused on building a maintainable React application and demonstrating practical state management patterns with Zustand.

## Live Demo

[View TaskFlow](https://taskflow-five-azure-13.vercel.app/)

## Features

- Create tasks with a title, description, and priority.
- View and manage tasks from a dashboard.
- Edit existing tasks.
- Change task status: To Do, In Progress, and Done.
- Delete tasks with a confirmation modal.
- Track total, completed, and remaining tasks.
- Persist tasks across page refreshes using browser local storage.
- Responsive sidebar with desktop and mobile layouts.
- Manage application and UI state with separate Zustand stores.

## Tech Stack

- **React** – UI development
- **TypeScript** – Static typing
- **Vite** – Development environment and build tool
- **Zustand** – Global state management
- **Zustand Persist Middleware** – Local state persistence
- **Tailwind CSS** – Styling
- **Lucide React** – Icons

## State Management

TaskFlow uses Zustand with two separate stores:

- **Task Store:** Manages task data and actions, including creating, editing, deleting, and changing task status. The persist middleware saves task data in browser local storage.
- **UI Store:** Manages interface state, including sidebar visibility and the Add, Edit, and Delete Confirmation modals.

Separating task data from UI state keeps the application organized and makes state management easier to maintain.

## Project Structure

```text
src/
├── components/
│   └── layout/
│       └── Sidebar.tsx
├── features/
│   └── tasks/
│       ├── components/
│       │   ├── AddTaskModal.tsx
│       │   ├── EditTaskModal.tsx
│       │   ├── DeleteConfirmationModal.tsx
│       │   └── TaskList.tsx
│       ├── store/
│       │   └── task.store.ts
│       └── types/
│           └── task.types.ts
├── pages/
│   └── DashboardPage.tsx
├── store/
│   └── ui.store.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/sahelhamed/taskflow.git
```

Navigate to the project directory:

```bash
cd taskflow
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### Production Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Current Limitations

- Task data is stored locally in the browser using local storage.
- There is no backend API, database, or user authentication.
- Tasks are not synchronized across different browsers or devices.

## Future Improvements

- Add task filtering and search.
- Integrate a backend API and database.
- Add user authentication.
- Introduce task due dates and additional task management features.

