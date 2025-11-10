import { SelectAllButtonWrapper } from "@/components/SelectAllButtonWrapper"
import { TodoForm } from "@/components/TodoForm"
import { TodoList } from "@/components/TodoList"
import { Suspense } from "react"

export default function Home() {
  return (
    <>
      <h1>Todo List</h1>

      <TodoForm />

      <Suspense fallback={<button disabled>Select All</button>}>
        <SelectAllButtonWrapper />
      </Suspense>

      <Suspense fallback={<ul>Loading...</ul>}>
        <TodoList />
      </Suspense>
    </>
  )
}
