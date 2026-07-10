function BarraAcciones({ onAbrirModal, borrarTodo }) {
  return (
    <div className="barra-acciones">
      <button onClick={onAbrirModal}>Agregar Nueva Tarea</button>
      <div>
        <button>Filtrar</button>
        <button onClick={() => {
          if (window.confirm('¿Estás segur@? Se eliminarán todas las tareas y categorías.')) {
            borrarTodo()
          }
        }}>Borrar Tareas</button>
      </div>
    </div>
  )
}

export default BarraAcciones