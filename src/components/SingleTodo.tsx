import {
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react'
import { Todo } from '../model'
import './styles.css'
import { AiFillEdit, AiFillDelete } from 'react-icons/ai'
import { MdDone } from 'react-icons/md'
import { Actions } from '../App'
import { Draggable } from '@hello-pangea/dnd'

interface Props {
  index: number
  todo: Todo
  todos: Todo[]
  dispatch: React.Dispatch<Actions>
}

export default function SingleTodo({
  index,
  todo,
  dispatch,
}: Props) {
  const [edit, setEdit] = useState<boolean>(false)
  const [editTodo, setEditTodo] = useState<string>(
    todo.todo,
  )
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => inputRef.current?.focus(), [edit])

  const handleDone = (id: number) => {
    dispatch({ type: 'done', payload: id })
  }

  const handleDelete = (id: number) => {
    dispatch({ type: 'remove', payload: id })
  }

  const handleEdit = (e: React.FormEvent, id: number) => {
    e.preventDefault()
    dispatch({
      type: 'edit',
      payload: { id, todo: editTodo },
    })
    setEdit(false)
  }

  return (
    <Draggable
      draggableId={todo.id.toString()}
      index={index}
    >
      {(provided, snapshot) => (
        <form
          className={`todos__single ${
            snapshot.isDragging ? 'drag' : ''
          }`}
          onSubmit={(e) => handleEdit(e, todo.id)}
          ref={provided.innerRef}
          {...provided.dragHandleProps}
          {...provided.draggableProps}
        >
          {edit ? (
            <input
              ref={inputRef}
              type='text'
              className='todos__single--text'
              value={editTodo}
              onChange={(e) => setEditTodo(e.target.value)}
            />
          ) : todo.isDone ? (
            <s className='todos__single--text'>
              {todo.todo}
            </s>
          ) : (
            <span className='todos__single--text'>
              {todo.todo}
            </span>
          )}

          <div>
            <span
              className='icon'
              onClick={() => setEdit(!edit)}
            >
              <AiFillEdit />
            </span>
            <span
              className='icon'
              onClick={() => handleDelete(todo.id)}
            >
              <AiFillDelete />
            </span>
            <span
              className='icon'
              onClick={() => handleDone(todo.id)}
            >
              <MdDone />
            </span>
          </div>
        </form>
      )}
    </Draggable>
  )
}
