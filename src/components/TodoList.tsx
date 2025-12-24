import { SetStateAction } from 'react'
import { Actions } from '../App'
import { Todo } from '../model'
import SingleTodo from './SingleTodo'
import './styles.css'

interface Props {
  todos: Todo[]
  completedTodos: Todo[]
  setCompletedTodos: React.Dispatch<SetStateAction<Todo[]>>
  dispatch: React.Dispatch<Actions>
}

export default function TodoList({
  todos,
  dispatch,
  completedTodos,
  setCompletedTodos,
}: Props) {
  return (
    <div className='container'>
      <div className='todos'>
        <span className='todos__heading'>Active Todos</span>
        {todos.map((todo) => (
          <SingleTodo
            todo={todo}
            key={todo.id}
            todos={todos}
            dispatch={dispatch}
          />
        ))}
      </div>
      <div className='todos remove'>
        <span className='todos__heading'>Active Todos</span>{' '}
        {todos.map((todo) => (
          <SingleTodo
            todo={todo}
            key={todo.id}
            todos={todos}
            dispatch={dispatch}
          />
        ))}
      </div>
    </div>
  )
}
