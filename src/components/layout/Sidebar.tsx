import { useUIStore } from '../../store/ui.store';

export default function Sidebar() {
  const isSidebarOpen = useUIStore(
    (state) => state.isSidebarOpen
  );

  if (!isSidebarOpen) return null;

  return (
    <aside className="w-64 min-h-screen bg-[#34483B] p-6 text-white">
      <h2 className="mb-10 text-xl font-bold">
        TaskFlow
      </h2>

      <nav className="space-y-4">
        <p className="cursor-pointer rounded-lg bg-white/10 p-3">
          Dashboard
        </p>

        <p className="cursor-pointer rounded-lg p-3 hover:bg-white/10">
          My Tasks
        </p>

        <p className="cursor-pointer rounded-lg p-3 hover:bg-white/10">
          Settings
        </p>
      </nav>
    </aside>
  );
}