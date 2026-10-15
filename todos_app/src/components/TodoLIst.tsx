
import { Delete } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import type { Todo } from "@/type/todos";

type TodoListProps = {
  items: Todo[];
  onDeleteTodo: (id: string) => void;
};

const TodoLIst = (props: TodoListProps) => {
  return (
    <div className="flex flex-col items-center gap-3">
      {props.items.map((item) => (
        <Card className="w-[300px]" key={item.id}>
          <div className="flex items-center justify-between p-4">
            <CardHeader className="p-0">
              <CardTitle>{item.text}</CardTitle>
            </CardHeader>

            <Button
              type="button"
              variant="destructive"
              size="icon"
              onClick={() => props.onDeleteTodo(item.id)}
              aria-label={`Delete ${item.text}`}
            >
              <Delete className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default TodoLIst;
