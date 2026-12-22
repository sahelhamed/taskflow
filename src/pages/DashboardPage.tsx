
import {
  PanelLeftOpen,
  ListTodo,
  CheckCircle2,
  Clock3,
} from 'lucide-react';

import { useTaskStore } from '../features/tasks/store/task.store';
import TaskList from '../features/tasks/components/TaskList';
import AddTaskModal from '../features/tasks/components/AddTaskModal';
import EditTaskModal from '../features/tasks/components/EditTaskModal';
import DeleteConfirmationModal from '../features/tasks/components/DeleteConfirmationModal';
import Sidebar from '../components/layout/Sidebar';
import { useUIStore } from '../store/ui.store';

export default function DashboardPage() {
  const tasks = useTaskStore((state) => state.tasks);

  const isSidebarOpen = useUIStore(
    (state) => state.isSidebarOpen
  );
  const toggleSidebar = useUIStore(
    (state) => state.toggleSidebar
  );
  const openAddTaskModal = useUIStore(
    (state) => state.openAddTaskModal
  );
  const editingTaskId = useUIStore(
    (state) => state.editingTaskId
  );

  const completedTasks = tasks.filter(
    (task) => task.status === 'done'
  ).length;

  const remainingTasks = tasks.length - completedTasks;

  return (
    <>
      <div className="flex min-h-screen bg-[#F5F1E8] text-[#34483B]">
        <Sidebar />

        <main className="min-w-0 flex-1 px-6 py-10">
          <header className="mb-10 flex items-center gap-4">
            {!isSidebarOpen && (
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Open sidebar"
                title="Open sidebar"
                className="shrink-0 rounded-lg bg-white p-3 text-[#34483B] shadow-sm transition hover:bg-gray-100"
              >
                <PanelLeftOpen size={20} />
              </button>
            )}

            <div>
              <h1 className="text-3xl font-bold">TaskFlow</h1>
              <p className="mt-2 text-gray-500">
                Manage your tasks and stay productive.
              </p>
            </div>
          </header>

          <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <StatCard
              label="Total Tasks"
              value={tasks.length}
              icon={<ListTodo size={22} />}
              iconClass="bg-[#E8EFE9] text-[#34483B]"
            />

            <StatCard
              label="Completed"
              value={completedTasks}
              icon={<CheckCircle2 size={22} />}
              iconClass="bg-[#E5F1E8] text-[#43845B]"
            />

            <StatCard
              label="Remaining"
              value={remainingTasks}
              icon={<Clock3 size={22} />}
              iconClass="bg-[#F5E9DF] text-[#B77B5B]"
            />
          </section>

          <section className="mb-8 flex items-center justify-between rounded-2xl bg-white p-6">
            <div>
              <h2 className="text-lg font-semibold">My Tasks</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your daily tasks.
              </p>
            </div>

            <button
              onClick={openAddTaskModal}
              className="rounded-xl bg-[#34483B] px-5 py-3 text-white transition hover:bg-[#26372D]"
            >
              + Add Task
            </button>
          </section>

          <section className="rounded-2xl bg-white p-6">
            <h2 className="mb-6 text-lg font-semibold">
              Task List
            </h2>

            <TaskList />
          </section>
        </main>
      </div>

      <AddTaskModal />
      <EditTaskModal key={editingTaskId ?? 'closed'} />
      <DeleteConfirmationModal />
    </>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
}

function StatCard({
  label,
  value,
  icon,
  iconClass,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-[#34483B]/5 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">
          {label}
        </p>

        <div className={`rounded-xl p-3 ${iconClass}`}>
          {icon}
        </div>
      </div>

      <p className="mt-5 text-3xl font-bold text-[#34483B]">
        {value}
      </p>
    </div>
  );
}
