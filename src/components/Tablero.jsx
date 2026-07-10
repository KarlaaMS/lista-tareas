import ColumnaCategoria from './ColumnaCategoria'
function Tablero ({tareas, categorias, toggleCompletada, eliminarTarea, editarTarea, agregarCategoria, eliminarCategoria, editarCategoria, borrarTodo, abrirModalTarea, filtro}) {

    const tareasFiltradas = tareas.filter(tarea => {
        if (filtro === 'pendientes') return !tarea.toggleCompletada
        if (filtro === 'completas') return tarea.toggleCompletada
        return true; // Todas
    })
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