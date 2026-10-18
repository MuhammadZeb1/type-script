import { ListChecks, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import type { Todo } from "@/type/todos";

type TodoListProps = {
  items: Todo[];
  onDeleteTodo: (id: string) => void;
};

const TodoLIst = ({ items, onDeleteTodo }: TodoListProps) => {
  if (items.length === 0) {
    return (
      <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-8 text-center">
        <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm ring-1 ring-slate-200/80">
          <ListChecks className="size-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-slate-700">Nothing on your list yet</p>
        <p className="mt-1 max-w-xs text-sm leading-6 text-slate-500">
          Add a task above and take the first small step.
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5" aria-label="Todo tasks" aria-live="polite">
      {items.map((item) => (
        <li
          className="group flex min-h-16 items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 transition-colors hover:border-violet-100 hover:bg-violet-50/30 sm:px-5"
          key={item.id}
        >
          <span
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full border-2 border-violet-200 bg-white transition-colors group-hover:border-violet-400"
          />
          <span className="min-w-0 flex-1 wrap-break-word text-sm font-medium leading-6 text-slate-700">
            {item.text}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 shrink-0 rounded-xl text-slate-400 hover:bg-rose-50 hover:text-rose-600"
            onClick={() => onDeleteTodo(item.id)}
            aria-label={`Delete ${item.text}`}
            title="Delete task"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </Button>
        </li>
      ))}
    </ul>
  );
};

export default TodoLIst;
