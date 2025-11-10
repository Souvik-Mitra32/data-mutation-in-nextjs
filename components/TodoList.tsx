import { getTodos } from "@/api/todos"

export async function TodoList() {
  const todos = await getTodos()

  return (
    <ul>
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{
            textDecoration: `${todo.completed ? "line-through" : ""}`,
          }}
        >
          {todo.title}
        </li>
      ))}
    </ul>
  )
}
