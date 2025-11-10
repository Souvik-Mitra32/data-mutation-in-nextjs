import { getTodos } from "@/api/todos"
import { SelectAllButton } from "./SelectAllButton"

export async function SelectAllButtonWrapper() {
  const todos = await getTodos()
  const ids = todos.map((todo) => todo.id)

  return <SelectAllButton ids={ids} />
}
