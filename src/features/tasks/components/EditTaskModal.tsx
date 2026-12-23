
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
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-3 sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-task-title"
        className="my-auto max-h-[calc(100dvh-24px)] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:max-h-[calc(100dvh-32px)] sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between sm:mb-6">
          <h2
            id="edit-task-title"
            className="text-lg font-bold text-[#34483B] sm:text-xl"
          >
            Edit Task
          </h2>

          <button
            type="button"
            onClick={closeEditTaskModal}
            aria-label="Close modal"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="edit-task-title-input"
              className="mb-2 block text-sm font-medium"
            >
              Task Title
            </label>

            <input
              id="edit-task-title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#B77B5B]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-task-description"
              className="mb-2 block text-sm font-medium"
            >
              Description
            </label>

            <textarea
              id="edit-task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              rows={3}
              className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#B77B5B]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-task-priority"
              className="mb-2 block text-sm font-medium"
            >
              Priority
            </label>

            <select
              id="edit-task-priority"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as TaskPriority)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#B77B5B]"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end sm:pt-3">
            <button
              type="button"
              onClick={closeEditTaskModal}
              className="w-full rounded-xl border border-gray-200 px-5 py-3 transition hover:bg-gray-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!title.trim()}
              className="w-full rounded-xl bg-[#34483B] px-5 py-3 text-white transition hover:bg-[#26372D] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
