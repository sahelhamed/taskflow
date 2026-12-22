
import { AlertTriangle, X } from 'lucide-react';

import { useTaskStore } from '../store/task.store';
import { useUIStore } from '../../../store/ui.store';

export default function DeleteConfirmationModal() {
  const deletingTaskId = useUIStore(
    (state) => state.deletingTaskId
  );

  const closeDeleteConfirmation = useUIStore(
    (state) => state.closeDeleteConfirmation
  );

  const task = useTaskStore((state) =>
    state.tasks.find((item) => item.id === deletingTaskId)
  );

  const deleteTask = useTaskStore((state) => state.deleteTask);

  if (!deletingTaskId || !task) return null;

  const handleDelete = () => {
    deleteTask(task.id);
    closeDeleteConfirmation();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-50 p-3 text-red-500">
              <AlertTriangle size={22} />
            </div>

            <h2
              id="delete-modal-title"
              className="text-xl font-bold text-[#34483B]"
            >
              Delete Task
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDeleteConfirmation}
            aria-label="Close modal"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm leading-6 text-gray-500">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-[#34483B]">
            "{task.title}"
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={closeDeleteConfirmation}
            className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="rounded-xl bg-red-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
