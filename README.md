# TaskFlow

A task management application built with React, TypeScript, Zustand, and Tailwind CSS.

TaskFlow is a frontend practice project focused on building a clean and maintainable React application while exploring practical state management patterns with Zustand.

## Live Demo

[View TaskFlow](https://taskflow-five-azure-13.vercel.app/)

## Features

- Create tasks with a title, description, and priority.
- View all tasks in a dashboard.
- Edit existing tasks.
- Change task status (To Do, In Progress, Done).
- Delete tasks.
- Track total, completed, and remaining tasks.
- Toggle the sidebar.
- Manage application state with Zustand.

## Tech Stack

- **React** – UI development
- **TypeScript** – Static typing
- **Vite** – Development environment and build tool
- **Zustand** – Global state management
- **Tailwind CSS** – Styling
- **Lucide React** – Icons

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

To create a production build:

```bash
npm run build
```

## State Management

TaskFlow uses Zustand to manage application state through two separate stores:

- **Task Store:** Manages task data and task-related actions, including adding, editing, deleting, and changing task status.
- **UI Store:** Manages interface state, including sidebar visibility and Add Task and Edit Task modal visibility.

This separation keeps task-related state independent from UI state and helps maintain a clear application structure.

## Current Limitations

- Tasks are currently stored in memory and are not persisted after a page refresh.
- The application currently uses client-side state management without a backend API.

## Future Improvements

- Persist tasks using local storage or a backend API.
- Add task filtering and search.
- Improve responsive design and accessibility.
- Add unit and end-to-end tests.
- Improve dashboard UI and user experience.

## License

This project is open-source and available under the MIT License.