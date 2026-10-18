import { Plus } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

type AddTodoProps = {
  onAddTodo: (text: string) => void;
};

function AddTodo({ onAddTodo }: AddTodoProps) {
  const [text, setText] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const task = text.trim();
    if (!task) return;

    onAddTodo(task);
    setText("");
  };

  return (
    <form className="flex gap-2.5" onSubmit={submit}>
      <label className="sr-only" htmlFor="new-task">
        Add a task
      </label>
      <Input
        id="new-task"
        className="h-12 rounded-xl border-slate-200 bg-slate-50/70 px-4 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-violet-400 focus-visible:bg-white focus-visible:ring-violet-400/20"
        onChange={handleChange}
        value={text}
        type="text"
        placeholder="What needs to get done?"
        autoComplete="off"
      />
      <Button
        type="submit"
        disabled={!text.trim()}
        aria-label="Add task"
        className="h-12 gap-2 rounded-xl bg-violet-600 px-4 text-white shadow-sm shadow-violet-200 hover:bg-violet-700 sm:px-5"
      >
        <Plus className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">Add task</span>
      </Button>
    </form>
  );
}

export default AddTodo;
