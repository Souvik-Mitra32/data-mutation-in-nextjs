"use client"

import { createTodo } from "@/actions/todos"
import Form from "next/form"

export function TodoForm() {
  return (
    <Form action={createTodo.bind(null, false)}>
      {" "}
      {/* Using bind method to pass extra arguments that are needed outside of formData*/}
      <label htmlFor="title">Title</label>
      <input type="text" name="title" id="title" />
      <button type="submit">Add</button>
    </Form>
  )
}
