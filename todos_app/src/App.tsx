import { ListTodo, Sparkles } from "lucide-react";
import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoLIst from "./components/TodoLIst";
import type { Todo } from "./type/todos";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodoHandler = (text: string) => {
    const id = Math.floor(Math.random() * 1000).toString();
    setTodos((prevTodos) => [...prevTodos, { id, text }]);
  };

  const deleteTodoHandler = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f6f7fb] px-4 py-10 text-slate-900 sm:px-6 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-152 -translate-x-1/2 rounded-full bg-violet-200/40 blur-3xl"
      />

      <main className="relative mx-auto w-full max-w-2xl">
        <header className="mb-8 sm:mb-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/80 px-3 py-1.5 text-xs font-semibold tracking-wide text-violet-700 shadow-sm">
            <Sparkles className="size-3.5" aria-hidden="true" />
            YOUR PERSONAL SPACE
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            One thing at a time.
          </h1>
          <p className="mt-3 max-w-lg text-base leading-7 text-slate-500 sm:text-lg">
            Get the little things out of your head and make room for what matters.
          </p>
        </header>

        <section
          aria-labelledby="tasks-heading"
          className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_80px_-40px_rgba(30,41,59,0.3)]"
        >
          <div className="p-5 sm:p-8">
            <AddTodo onAddTodo={addTodoHandler} />

            <div className="mb-4 mt-8 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-violet-50 text-violet-700">
                  <ListTodo className="size-4.5" aria-hidden="true" />
                </div>
                <h2
                  id="tasks-heading"
                  className="text-lg font-semibold tracking-tight text-slate-900"
                >
                  Your tasks
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold tabular-nums text-slate-600">
                {todos.length} {todos.length === 1 ? "task" : "tasks"}
              </span>
            </div>

            <TodoLIst items={todos} onDeleteTodo={deleteTodoHandler} />
          </div>
          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-center text-xs font-medium text-slate-400 sm:px-8">
            Small steps add up. Keep going.
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
