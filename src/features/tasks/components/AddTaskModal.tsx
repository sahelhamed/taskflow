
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#34483B]">
            Add New Task
          </h2>

          <button
            type="button"
            onClick={handleClose}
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
              autoFocus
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
                setPriority(e.target.value as typeof priority)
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
              onClick={handleClose}
              className="rounded-xl border px-5 py-3"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!title.trim()}
              className="rounded-xl bg-[#34483B] px-5 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Create Task
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
