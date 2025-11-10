"use client"

import { ToggleTodo } from "@/actions/todos"
import { useTransition } from "react"

type TodoItemProps = {
  id: number
  title: string
  completed: boolean
}

export function TodoItem({ id, title, completed }: TodoItemProps) {
  const [isPending, startTransition] = useTransition()

  return (
    <li>
      <input
        type="checkbox"
        id={`todo-${id}`}
        checked={completed}
        disabled={isPending}
        onChange={(e) => {
          startTransition(async () => await ToggleTodo(id, e.target.checked))
        }}
      />
      <label
        htmlFor={`todo-${id}`}
        style={{ opacity: `${completed ? "30%" : "100%"}` }}
      >
        {title}
      </label>
    </li>
  )
}
