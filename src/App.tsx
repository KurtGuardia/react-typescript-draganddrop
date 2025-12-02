import { useReducer, useState } from 'react'
import './App.css'
import InputField from './components/InputField'
import { Todo } from './model'
import TodoList from './components/TodoList'
import {
  DragDropContext,
  DropResult,
} from '@hello-pangea/dnd'

export type Actions =
  | { type: 'add'; payload: string }
  | { type: 'edit'; payload: { id: number; todo: string } }
  | { type: 'done'; payload: number }
  | { type: 'remove'; payload: number }
  | { type: 'set'; payload: Todo[] }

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
    case 'set':
      return action.payload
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

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result

    if (
      !destination ||
      (destination.droppableId === source.droppableId &&
        destination.index === source.index)
    )
      return

    let add,
      active = state,
      completed = completedTodos

    if (source.droppableId === 'TodosList') {
      add = active[source.index]
      active.splice(source.index, 1)
    } else {
      add = completed[source.index]
      completed.splice(source.index, 1)
    }

    if (destination.droppableId === 'TodosList') {
      active.splice(destination.index, 0, add)
    } else {
      completed.splice(destination.index, 0, add)
    }

    setCompletedTodos(completed)
    dispatch({ type: 'set', payload: active })
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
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
    </DragDropContext>
  )
}

export default App
