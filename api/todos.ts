import { wait } from "@/utils/wait"
import { revalidatePath } from "next/cache"

type Todo = {
  id: number
  title: string
  completed: boolean
}

export async function getTodos() {
  // await wait(2000)

  const res = await fetch("http://localhost:3001/todos")
  const { data } = await res.json()

  return data as Todo[]
}
