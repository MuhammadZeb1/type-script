import { useState } from "react"
import AddTodo from "./components/AddTodo"
import TodoLIst from "./components/TodoLIst"
import type { Todo } from "./type/todos";


function App() {
    const [todos, setTodos] = useState<Todo[]>([])

    const addTodoHandler = (text:string) => {
      const id = Math.floor(Math.random() * 1000).toString()
      setTodos((prevTodos) => [...prevTodos, { id, text }])
    }
    const deleteTodoHandler = (id:string) => {
      console.log("first", id)
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
    }

  return (
    <>
     <div className = "flex flex-col  bg-[#353536] gap-3.5 h-screen w-screen justify-center items-center">
      <AddTodo onAddTodo={addTodoHandler}/>
      <TodoLIst items = {todos} onDeleteTodo={deleteTodoHandler}/>
     </div>
    </>
  )
}

export default App
