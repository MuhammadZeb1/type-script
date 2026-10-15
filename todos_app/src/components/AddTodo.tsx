import { Button } from './ui/button'
import { Input } from './ui/input'
import { useState, type ChangeEvent, type SubmitEvent } from "react";

function AddTodo() {
    const [text,SetText]= useState<string>("")

    const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
        SetText(e.target.value)
    }

    const submit = (e:SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        alert(text)
    }
  return (
    <>
    <form action=""
    className="flex gap-2"
    onSubmit={submit}
    >
        <Input
        className="text-blue-200"
        onChange={handleChange}
        type="text" placeholder="Add a new todo" />
        <Button type="submit" className="text-blue-50 bg-indigo-950">add to task</Button>
    </form>
    </>
  )
}

export default AddTodo