import { AiOutlineMore } from "react-icons/ai";
import TareaItem from "./TareaItem";
import MenuTresPuntos from "./MenuTresPuntos";

function ColumnaCategoria({ categoria, tareas, toggleCompletada, eliminarTarea, editarTarea, eliminarCategoria, editarCategoria, abrirModalTarea }) {

  const tareasPendientes = tareas.filter(t => !t.completada)
  const tareasCompletas = tareas.filter(t => t.completada)

  return (
    <div className="columna">

      {/* Encabezado */}
      <div className="columna-header">
        <h3>{categoria}</h3>
        {categoria !== 'Sin Categoría' && (
          <MenuTresPuntos 
            categoria={categoria} 
            eliminarCategoria={eliminarCategoria} 
            editarCategoria={editarCategoria} 
          />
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
          eliminar={eliminarTarea} 
          abrirModalTarea={abrirModalTarea}
          />
        ))}
      </div>

      {/* Completas */}
      <div>
        <p>Completas</p>
        {tareasCompletas.map(tarea => (
          <TareaItem key={tarea.id} tarea={tarea} toggleCompletada={toggleCompletada} abrirModalTarea={abrirModalTarea}/>
        ))}
      </div>

    </div>
  )
}

export default ColumnaCategoria