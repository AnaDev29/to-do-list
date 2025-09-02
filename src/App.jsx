import ToDoItem from '../src/ToDoApp/ToDoItem.jsx'
import { useState } from 'react'

function App() {

  const [tareas, setTareas] = useState([])
  const [input, setInput] = useState("")

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([...tareas, { id: Date.now(), text: input.trim(), completed: false }]);
      setInput("")
    }
  }

  const toggleCompletado = (id) => {
    setTareas(
      tareas.map((tarea) => tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea)
    )
  }

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea)=> tarea.id !== id))

  }

  const editarTarea = (id, nuevoTexto) => {
    setTareas(tareas.map((tarea) => tarea.id === id ? { ...tarea, text: nuevoTexto } : tarea));
  }




  return (
    <>
      <div className='max-w-md mx-auto mt-10 p-4 rounded-xl shadow-lg bg-purple-50 border border-purple-200'>
        <h1 className='text-4xl font-extrabold mb-6 text-center text-purple-700 drop-shadow'>LISTA DE TAREAS</h1>
        <div className='flex gap-3 mb-6'>
          <input className='flex-1 p-2 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400' type="text" name="" id="" value={input} placeholder='Añadir tarea' onChange={(e) => { setInput(e.target.value) }} />
          <button className='bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow' onClick={agregarTarea} >Agregar Tarea</button>
        </div>
        <div className='space-y-3'>
          {tareas.map((tarea) => (<ToDoItem key={tarea.id} tarea={tarea} toggleCompletado={toggleCompletado} eliminarTarea={eliminarTarea} editarTarea={editarTarea} />))}
        </div>
      </div>
    </>
  )
}

export default App
