import { AiOutlineMore } from "react-icons/ai";
import TareaItem from "./TareaItem";

function ColumnaCategoria({ categoria, tareas, toggleCompletada, eliminarTarea, editarTarea, eliminarCategoria, editarCategoria }) {

  const tareasPendientes = tareas.filter(t => !t.completada)
  const tareasCompletas = tareas.filter(t => t.completada)

  return (
    <div className="columna">

      {/* Encabezado */}
      <div className="columna-header">
        <h3>{categoria}</h3>
        {categoria !== 'Sin Categoría' && (
          <button><AiOutlineMore /></button> 
        )}
      </div>

      {/* Pendientes */}
      <div>
        <p>Pendientes</p>
        {tareasPendientes.map(tarea => (
          <TareaItem 
          key={tarea.id} 
          tarea={tarea} 
          toggleCompletada={toggleCompletada} 
          editar={editarTarea} 
          eliminar={eliminarTarea} />
        ))}
      </div>

      {/* Completas */}
      <div>
        <p>Completas</p>
        {tareasCompletas.map(tarea => (
          <TareaItem key={tarea.id} tarea={tarea} toggleCompletada={toggleCompletada} />
        ))}
      </div>

    </div>
  )
}

export default ColumnaCategoria