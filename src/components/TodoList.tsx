import { SetStateAction } from 'react'
import { Actions } from '../App'
import { Todo } from '../model'
import SingleTodo from './SingleTodo'
import './styles.css'
import { Droppable } from '@hello-pangea/dnd'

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
      <Droppable droppableId='TodosList'>
        {(provided, snapshot) => (
          <div
            className={`todos ${
              snapshot.isDraggingOver ? 'dragactive' : ''
            }`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            <span className='todos__heading'>
              Active Todos
            </span>
            {todos.map((todo, index) => (
              <SingleTodo
                index={index}
                todo={todo}
                key={todo.id}
                todos={todos}
                dispatch={dispatch}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <Droppable droppableId='TodosRemove'>
        {(provided, snapshot) => (
          <div
            className={`todos remove ${
              snapshot.isDraggingOver ? 'dragcomplete' : ''
            }`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            <span className='todos__heading'>
              Active Todos
            </span>{' '}
            {completedTodos.map((todo, index) => (
              <SingleTodo
                index={index}
                todo={todo}
                key={todo.id}
                todos={completedTodos}
                dispatch={dispatch}
              />
            ))}{' '}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
