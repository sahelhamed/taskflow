
import { PanelLeftOpen } from 'lucide-react';
import { useTaskStore } from '../features/tasks/store/task.store';
import TaskList from '../features/tasks/components/TaskList';
import AddTaskModal from '../features/tasks/components/AddTaskModal';
import EditTaskModal from '../features/tasks/components/EditTaskModal';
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

          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label="Total Tasks" value={tasks.length} />
            <StatCard label="Completed" value={completedTasks} />
            <StatCard
              label="Remaining"
              value={tasks.length - completedTasks}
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
              className="rounded-xl bg-[#34483B] px-5 py-3 text-white hover:bg-[#26372D]"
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
    </>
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
