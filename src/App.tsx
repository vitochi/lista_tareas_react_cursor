import { useState } from 'react'
import './App.css'

// Definimos el tipo para una tarea
interface Todo {
  id: number
  text: string
  completed: boolean
}

function App() {
  // Estado para almacenar las tareas
  const [todos, setTodos] = useState<Todo[]>([])
  // Estado para el texto de la nueva tarea
  const [newTodo, setNewTodo] = useState('')

  // Función para agregar una nueva tarea
  const addTodo = () => {
    if (newTodo.trim() !== '') {
      const todo: Todo = {
        id: Date.now(), // Usamos timestamp como ID único
        text: newTodo.trim(),
        completed: false
      }
      setTodos([...todos, todo])
      setNewTodo('') // Limpiamos el input
    }
  }

  // Función para marcar una tarea como completada
  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // Función para eliminar una tarea
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // Función para manejar la tecla Enter
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }

  return (
    <div className="app">
      <h1>Mi Lista de Tareas</h1>
      
      {/* Formulario para agregar tareas */}
      <div className="todo-input">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="¿Qué necesitas hacer?"
          className="todo-input-field"
        />
        <button onClick={addTodo} className="add-button">
          Agregar
        </button>
      </div>

      {/* Lista de tareas */}
      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">No hay tareas. ¡Agrega una nueva!</p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              <span className="todo-text">{todo.text}</span>
              <button 
                onClick={() => deleteTodo(todo.id)}
                className="delete-button"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>

      {/* Contador de tareas */}
      {todos.length > 0 && (
        <div className="todo-stats">
          <p>
            Tareas completadas: {todos.filter(todo => todo.completed).length} de {todos.length}
          </p>
        </div>
      )}
    </div>
  )
}

export default App
