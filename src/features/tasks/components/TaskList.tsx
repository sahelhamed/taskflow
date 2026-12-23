
import {
  Pencil,
  Trash2,
  CalendarDays,
  ClipboardList,
} from 'lucide-react';

import { useTaskStore } from '../store/task.store';
import { useUIStore } from '../../../store/ui.store';

import type {
  TaskPriority,
  TaskStatus,
} from '../types/task.types';

const priorityStyles: Record<TaskPriority, string> = {
  low: 'bg-[#E8EFE9] text-[#43845B]',
  medium: 'bg-[#F5EBDD] text-[#A87936]',
  high: 'bg-[#F7E5E1] text-[#B85C4A]',
};

const statusStyles: Record<TaskStatus, string> = {
  todo: 'bg-gray-100 text-gray-600',
  'in-progress': 'bg-blue-50 text-blue-700',
  done: 'bg-[#E5F1E8] text-[#43845B]',
};

export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);

  const changeStatus = useTaskStore(
    (state) => state.changeStatus
  );

  const openEditTaskModal = useUIStore(
    (state) => state.openEditTaskModal
  );

  const openDeleteConfirmation = useUIStore(
    (state) => state.openDeleteConfirmation
  );

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 py-14 text-center">
        <div className="mb-4 rounded-full bg-[#E8EFE9] p-4 text-[#34483B]">
          <ClipboardList size={28} />
        </div>

        <h3 className="font-semibold text-[#34483B]">
          No tasks yet
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Create your first task to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <article
          key={task.id}
          className="rounded-xl border border-gray-100 bg-white p-4 transition duration-200 hover:border-[#34483B]/20 hover:shadow-md sm:p-5"
        >
          <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-5">
            {/* Task information */}
            <div className="min-w-0 flex-1">
              <h3
                className={`break-words text-base font-semibold ${
                  task.status === 'done'
                    ? 'text-gray-400 line-through'
                    : 'text-[#34483B]'
                }`}
              >
                {task.title}
              </h3>

              {task.description && (
                <p className="mt-2 break-words text-sm leading-6 text-gray-500">
                  {task.description}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${priorityStyles[task.priority]}`}
                >
                  {task.priority} Priority
                </span>

                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <CalendarDays size={14} />
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Task actions */}
            <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3 lg:shrink-0 lg:justify-start lg:border-0 lg:pt-0">
              <select
                value={task.status}
                onChange={(e) =>
                  changeStatus(
                    task.id,
                    e.target.value as TaskStatus
                  )
                }
                aria-label={`Change status of ${task.title}`}
                className={`max-w-full rounded-lg border-0 px-3 py-2.5 text-xs font-medium outline-none ring-1 ring-inset ring-transparent focus:ring-[#34483B]/30 ${statusStyles[task.status]}`}
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEditTaskModal(task.id)}
                  aria-label={`Edit ${task.title}`}
                  title="Edit task"
                  className="rounded-lg p-2.5 text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  <Pencil size={17} />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openDeleteConfirmation(task.id)
                  }
                  aria-label={`Delete ${task.title}`}
                  title="Delete task"
                  className="rounded-lg p-2.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
