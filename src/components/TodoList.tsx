import { Todo } from '../model'
import SingleTodo from './SingleTodo'
import './styles.css'

interface Props {
  todos: Todo[]
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>
}

export default function TodoList({
  todos,
  setTodos,
}: Props) {
  return (
    <div>
      {todos.map((todo) => (
        <SingleTodo
          todo={todo}
          key={todo.id}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
    </div>
  )
}
