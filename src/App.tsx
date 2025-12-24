import { useReducer, useState } from 'react'
import './App.css'
import InputField from './components/InputField'
import { Todo } from './model'
import TodoList from './components/TodoList'

export type Actions =
  | { type: 'add'; payload: string }
  | { type: 'edit'; payload: { id: number; todo: string } }
  | { type: 'done'; payload: number }
  | { type: 'remove'; payload: number }

const TodosReducer = (state: Todo[], action: Actions) => {
  switch (action.type) {
    case 'add':
      return [
        ...state,
        {
          id: Date.now(),
          todo: action.payload,
          isDone: false,
        },
      ]
    case 'edit':
      return state.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, todo: action.payload.todo }
          : todo,
      )
    case 'remove':
      return state.filter(
        (todo) => todo.id !== action.payload,
      )
    case 'done':
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, isDone: !todo.isDone }
          : todo,
      )
    default:
      return state
  }
}

const App: React.FC = () => {
  const [todo, setTodo] = useState<string>('')
  const [completedTodos, setCompletedTodos] = useState<
    Todo[]
  >([])
  const [state, dispatch] = useReducer(TodosReducer, [])

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()

    if (todo) {
      dispatch({ type: 'add', payload: todo })
      setTodo('')
    }
  }

  return (
    <div className='App'>
      <span className='heading'>Taskify</span>
      <InputField
        todo={todo}
        setTodo={setTodo}
        handleAdd={handleAdd}
      />
      <TodoList
        todos={state}
        dispatch={dispatch}
        completedTodos={completedTodos}
        setCompletedTodos={setCompletedTodos}
      />
    </div>
  )
}

export default App
