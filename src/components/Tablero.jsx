import ColumnaCategoria from './ColumnaCategoria'
function Tablero ({tareas, categorias, toggleCompletada, eliminarTarea, editarTarea, agregarCategoria, eliminarCategoria, editarCategoria, borrarTodo}) {
    return (
        <div className="tablero">
            {categorias.map((categoria) => (
                <ColumnaCategoria
                    key={categoria}
                    categoria={categoria}
                    tareas={tareas.filter((tarea) => tarea.categoria === categoria)}
                    toggleCompletada={toggleCompletada}
                    eliminarTarea={eliminarTarea}
                    editarTarea={editarTarea}
                    eliminarCategoria={eliminarCategoria}
                    editarCategoria={editarCategoria}
                    borrarTodo={borrarTodo}
                />
            ))}  
        </div>
    )
}

export default Tablero