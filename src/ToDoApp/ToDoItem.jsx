import { useState } from 'react';

const ToDoItem = ({ tarea, toggleCompletado, eliminarTarea, editarTarea }) => {
    const [editando, setEditando] = useState(false);
    const [nuevoTexto, setNuevoTexto] = useState(tarea.text);

    const handleEditar = () => {
        if (editando && nuevoTexto.trim()) {
            editarTarea(tarea.id, nuevoTexto.trim());
        }
        setEditando(!editando);
    };

    return (
        <div className="flex items-center gap-3 justify-between border border-purple-300 p-3 shadow rounded-lg bg-white">
            {editando ? (
                <input
                    className="p-1 border border-purple-400 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-purple-400"
                    value={nuevoTexto}
                    onChange={e => setNuevoTexto(e.target.value)}
                    autoFocus
                />
            ) : (
                <span className={tarea.completed ? 'line-through text-purple-400' : 'text-purple-700'}>{tarea.text}</span>
            )}
            <div className="flex flex-col gap-2 ">
                <input className="w-4 h-4 accent-purple-600" type="checkbox" checked={tarea.completed} onChange={() => toggleCompletado(tarea.id)} />
                <button className="rounded-lg px-4 py-1 bg-purple-200 hover:bg-purple-300 text-purple-700 font-semibold transition" onClick={handleEditar}>{editando ? 'Guardar' : 'Editar tarea'}</button>
                <button className="rounded-lg px-4 py-1 bg-purple-500 hover:bg-purple-600 text-white font-semibold transition" onClick={() => eliminarTarea(tarea.id)}>Eliminar tarea</button>
            </div>
        </div>
    )
}

export default ToDoItem