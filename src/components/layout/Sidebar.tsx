
import { PanelLeftClose, X } from 'lucide-react';
import { useUIStore } from '../../store/ui.store';

interface SidebarProps {
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const isSidebarOpen = useUIStore(
    (state) => state.isSidebarOpen
  );

  const toggleSidebar = useUIStore(
    (state) => state.toggleSidebar
  );

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#34483B] px-6 py-6 text-white shadow-xl transition-transform duration-300 md:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-xl font-bold">TaskFlow</h2>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            title="Close sidebar"
            className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-4">
          <p
            onClick={onCloseMobile}
            className="cursor-pointer rounded-lg bg-white/10 p-3"
          >
            Dashboard
          </p>
          <p
            onClick={onCloseMobile}
            className="cursor-pointer rounded-lg p-3 hover:bg-white/10"
          >
            My Tasks
          </p>
          <p
            onClick={onCloseMobile}
            className="cursor-pointer rounded-lg p-3 hover:bg-white/10"
          >
            Settings
          </p>
        </nav>
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`hidden min-h-screen shrink-0 overflow-hidden bg-[#34483B] text-white transition-[width] duration-300 ease-in-out md:block ${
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
    </>
  );
}
