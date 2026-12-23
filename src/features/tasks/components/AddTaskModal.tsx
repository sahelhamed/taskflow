
import { useState } from 'react';
import type { FormEvent } from 'react';

import { useTaskStore } from '../store/task.store';
import { useUIStore } from '../../../store/ui.store';

export default function AddTaskModal() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const isOpen = useUIStore((state) => state.isAddTaskModalOpen);
  const closeModal = useUIStore((state) => state.closeAddTaskModal);

  const addTask = useTaskStore((state) => state.addTask);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      description: description.trim(),
      status: 'todo',
      priority,
    });

    setTitle('');
    setDescription('');
    setPriority('medium');

    closeModal();
  };

  const handleClose = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-3 sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-task-title"
        className="my-auto max-h-[calc(100dvh-24px)] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:max-h-[calc(100dvh-32px)] sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between sm:mb-6">
          <h2
            id="add-task-title"
            className="text-lg font-bold text-[#34483B] sm:text-xl"
          >
            Add New Task
          </h2>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="task-title"
              className="mb-2 block text-sm font-medium"
            >
              Task Title
            </label>

            <input
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              autoFocus
              required
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#B77B5B]"
            />
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="mb-2 block text-sm font-medium"
            >
              Description
            </label>

            <textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter task description"
              rows={3}
              className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#B77B5B]"
            />
          </div>

          <div>
            <label
              htmlFor="task-priority"
              className="mb-2 block text-sm font-medium"
            >
              Priority
            </label>

            <select
              id="task-priority"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as typeof priority)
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
              onClick={handleClose}
              className="w-full rounded-xl border border-gray-200 px-5 py-3 transition hover:bg-gray-50 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!title.trim()}
              className="w-full rounded-xl bg-[#34483B] px-5 py-3 text-white transition hover:bg-[#26372D] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
