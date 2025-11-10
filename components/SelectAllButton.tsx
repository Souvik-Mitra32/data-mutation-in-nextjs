"use client"

import { ToggleTodo } from "@/actions/todos"
import { useTransition } from "react"

export function SelectAllButton({ ids }: { ids: number[] }) {
  const [isPending, startTransition] = useTransition()

  return (
    <button
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          // This is not an idle way to handle selecting all items with a single click
          await Promise.all(ids.map((id) => ToggleTodo(id, true)))
        })
      }
    >
      {isPending ? "Selecting..." : "Select all"}
    </button>
  )
}
