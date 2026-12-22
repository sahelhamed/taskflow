
import { useTaskStore } from '../store/task.store';
import { useUIStore } from '../../../store/ui.store';

export default function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const changeStatus = useTaskStore((state) => state.changeStatus);

  const openEditTaskModal = useUIStore(
    (state) => state.openEditTaskModal
  );

  if (tasks.length === 0) {
    return <p className="text-gray-500">No tasks yet.</p>;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4"
        >
          <div>
            <h3 className="font-semibold">{task.title}</h3>

            <p className="mt-1 text-sm text-gray-500">
              {task.description}
            </p>

            <span className="text-xs text-gray-500">
              {task.priority}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={task.status}
              onChange={(e) =>
                changeStatus(
                  task.id,
                  e.target.value as typeof task.status
                )
              }
              className="rounded-lg border p-2 text-sm"
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <button
              type="button"
              onClick={() => openEditTaskModal(task.id)}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              className="text-sm text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
