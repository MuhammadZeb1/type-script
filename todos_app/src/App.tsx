import AddTodo from "./components/AddTodo"
import TodoLIst from "./components/TodoLIst"



function App() {
    const todos = [{ id: 1, text: "Learn React" }]

  return (
    <>
     <div className = "flex flex-col  bg-[#353536] gap-3.5 h-screen w-screen justify-center items-center">
      <AddTodo/>
      <TodoLIst items = {todos}/>
     </div>
    </>
  )
}

export default App
