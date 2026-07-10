import ColumnaCategoria from './ColumnaCategoria'
function Tablero ({tareas, categorias, toggleCompletada, eliminarTarea, editarTarea, agregarCategoria, eliminarCategoria, editarCategoria, borrarTodo, abrirModalTarea}) {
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
                    abrirModalTarea={abrirModalTarea}
                />
            ))}  
        </div>
    )
}

export default Tablero