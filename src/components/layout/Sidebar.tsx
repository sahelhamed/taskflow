
import { PanelLeftClose } from 'lucide-react';
import { useUIStore } from '../../store/ui.store';

export default function Sidebar() {
  const isSidebarOpen = useUIStore(
    (state) => state.isSidebarOpen
  );

  const toggleSidebar = useUIStore(
    (state) => state.toggleSidebar
  );

  return (
    <aside
      className={`min-h-screen shrink-0 overflow-hidden bg-[#34483B] text-white transition-[width] duration-300 ease-in-out ${
        isSidebarOpen ? 'w-64' : 'w-0'
      }`}
    >
      <div className="w-64 px-6 py-6">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            TaskFlow
          </h2>

          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Close sidebar"
            title="Close sidebar"
            className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <PanelLeftClose size={20} />
          </button>
        </div>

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
      </div>
    </aside>
  );
}
