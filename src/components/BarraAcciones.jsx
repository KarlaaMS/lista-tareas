import { MdFormatColorReset } from "react-icons/md"

function BarraAcciones({ onAbrirModal, borrarTodo, filtro, setFiltro }) {

  return (
    <div className="barra-acciones">
      <button className="btn-agregar" onClick={onAbrirModal}>Agregar Nueva Tarea</button>
      <div className="barra-derecha">
        <div className="filtros">
          <button 
            onClick={() => setFiltro('todas')}
          >Todas</button>
          <button 
            onClick={() => setFiltro('pendientes')}
          >Pendientes</button>
          <button 
            onClick={() => setFiltro('completas')}
          >Completas</button>

        </div>
        <button className="btn-borrar" onClick={() => {
          if (window.confirm('¿Estás segura? Se eliminarán todas las tareas y categorías.')) {
            borrarTodo()
          }
        }}>Borrar Tareas</button>
      </div>
    </div>
  )
}

export default BarraAcciones