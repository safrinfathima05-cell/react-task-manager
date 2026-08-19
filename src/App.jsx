import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // Add Task
  const handleAddTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  // Complete / Uncomplete Task
  const handleToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  // Clear completed tasks
  const handleClearCompleted = () => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => !task.completed)
    );
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const activeCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Task Manager
          </h1>

          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Manage your daily tasks efficiently
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-2xl bg-white p-5 shadow-lg sm:p-8">

          {/* Add Task */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleAddTask();
                }
              }}
              placeholder="Enter a new task..."
              className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              onClick={handleAddTask}
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 active:scale-95"
            >
              Add Task
            </button>
          </div>

          {/* Statistics */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 p-4 text-center">
              <p className="text-2xl font-bold text-slate-900">
                {tasks.length}
              </p>

              <p className="text-xs text-slate-500">
                Total
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">
                {activeCount}
              </p>

              <p className="text-xs text-slate-500">
                Active
              </p>
            </div>

            <div className="rounded-xl bg-green-50 p-4 text-center">
              <p className="text-2xl font-bold text-green-600">
                {completedCount}
              </p>

              <p className="text-xs text-slate-500">
                Completed
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filter === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All
              </button>

              <button
                onClick={() => setFilter("active")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filter === "active"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Active
              </button>

              <button
                onClick={() => setFilter("completed")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filter === "completed"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                Completed
              </button>
            </div>

            {completedCount > 0 && (
              <button
                onClick={handleClearCompleted}
                className="text-sm font-medium text-red-500 hover:text-red-600"
              >
                Clear completed
              </button>
            )}
          </div>

          {/* Task List */}
          <div className="mt-5 space-y-3">

            {filteredTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
                <p className="text-slate-500">
                  {tasks.length === 0
                    ? "No tasks yet. Add your first task!"
                    : "No tasks found for this filter."}
                </p>
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:shadow-sm"
                >

                  {/* Checkbox */}
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() =>
                      handleToggleTask(task.id)
                    }
                    className="h-5 w-5 cursor-pointer accent-blue-600"
                  />

                  {/* Task Title */}
                  <p
                    className={`flex-1 text-sm sm:text-base ${
                      task.completed
                        ? "text-slate-400 line-through"
                        : "text-slate-700"
                    }`}
                  >
                    {task.title}
                  </p>

                  {/* Delete */}
                  <button
                    onClick={() =>
                      handleDeleteTask(task.id)
                    }
                    className="rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}

          </div>
        </div>

        {/* Footer */}
        <p className="mt-5 text-center text-xs text-slate-400">
          React + Tailwind CSS Task Manager
        </p>
      </div>
    </div>
  );
}

export default App;