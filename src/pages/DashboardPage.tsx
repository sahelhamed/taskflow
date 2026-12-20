import { useState } from 'react';
import { useTaskStore } from '../features/tasks/store/task.store';
import TaskList from '../features/tasks/components/TaskList';

export default function DashboardPage() {
  const [title, setTitle] = useState('');

  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);

  const completedTasks = tasks.filter(
    (task) => task.status === 'done'
  ).length;

  const handleAddTask = () => {
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      status: 'todo',
      priority: 'medium',
    });

    setTitle('');
  };

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#34483B]">
      <div className="mx-auto max-w-6xl px-6 py-10">

        <header className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">TaskFlow</h1>
            <p className="mt-2 text-gray-500">
              Manage your tasks and stay productive.
            </p>
          </div>

          <span className="rounded-full bg-white px-4 py-2 text-sm">
            Dashboard
          </span>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total Tasks" value={tasks.length} />
          <StatCard label="Completed" value={completedTasks} />
          <StatCard
            label="Remaining"
            value={tasks.length - completedTasks}
          />
        </section>

        {/* Add Task */}
        <section className="mb-8 rounded-2xl bg-white p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Add New Task
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddTask();
              }}
              placeholder="What needs to be done?"
              className="flex-1 rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#B77B5B]"
            />

            <button
              onClick={handleAddTask}
              className="rounded-xl bg-[#34483B] px-6 py-3 text-white hover:bg-[#26372D]"
            >
              Add Task
            </button>
          </div>
        </section>

        {/* Task List */}
        <section className="rounded-2xl bg-white p-6">
          <h2 className="mb-6 text-lg font-semibold">
            My Tasks
          </h2>

          <TaskList />
        </section>

      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-3 text-3xl font-bold">{value}</p>
    </div>
  );
}