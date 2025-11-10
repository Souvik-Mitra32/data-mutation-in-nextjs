"use server"

import { wait } from "@/utils/wait"
import { revalidatePath } from "next/cache"

// Server actions in Forms
export async function createTodo(completed: boolean, formData: FormData) {
  const title = formData.get("title")

  await fetch("http://localhost:3001/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, completed }),
  })

  revalidatePath("/")
}

// Server actions Not in Forms
export async function ToggleTodo(id: number, completed: boolean) {
  await wait(2000)

  await fetch(`http://localhost:3001/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ completed }),
  })

  revalidatePath("/")
}
