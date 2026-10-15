import { Delete } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";

type TodoListProps = {
  items: { id: number; text: string }[];
};

const TodoList: React.FC<TodoListProps> = (props) => {
  console.log(props);

  return (
    <div className="  gap-3 items-center">
      {props.items.map((item) => (
        <Card className="w-[300px]" key={item.id}>
          <div className="flex justify-between items-center p-4">
            <CardHeader>
            <CardTitle>{item.text}</CardTitle>
          </CardHeader>
          <Button variant="destructive" size="icon">
            <Delete className="w-4 h-4" />
          </Button>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default TodoList;