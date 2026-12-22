
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useTaskStore } from '../store/task.store';
import { useUIStore } from '../../../store/ui.store';
import type { TaskPriority } from '../types/task.types';

export default function EditTaskModal() {
  const editingTaskId = useUIStore(
    (state) => state.editingTaskId
  );
  const closeEditTaskModal = useUIStore(
    (state) => state.closeEditTaskModal
  );

  const task = useTaskStore((state) =>
    state.tasks.find((item) => item.id === editingTaskId)
  );

  const updateTask = useTaskStore((state) => state.updateTask);

  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(
    task?.description ?? ''
  );
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? 'medium'
  );

  if (!task) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      priority,
    });

    closeEditTaskModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-task-title"
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2
            id="edit-task-title"
            className="text-xl font-bold text-[#34483B]"
          >
            Edit Task
          </h2>

          <button
            type="button"
            onClick={closeEditTaskModal}
            aria-label="Close modal"
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Task Title
            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#B77B5B]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              rows={3}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#B77B5B]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Priority
            </label>

            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as TaskPriority)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={closeEditTaskModal}
              className="rounded-xl border px-5 py-3"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!title.trim()}
              className="rounded-xl bg-[#34483B] px-5 py-3 text-white hover:bg-[#26372D] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
