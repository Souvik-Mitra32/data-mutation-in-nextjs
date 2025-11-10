"use server"

import { revalidatePath } from "next/cache"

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
