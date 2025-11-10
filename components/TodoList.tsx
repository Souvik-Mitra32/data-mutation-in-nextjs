import { getTodos } from "@/api/todos"
import { TodoItem } from "./TodoItem"

export async function TodoList() {
  const todos = await getTodos()

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} {...todo} />
      ))}
    </ul>
  )
}
