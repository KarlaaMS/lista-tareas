import { useState } from 'react'

function ModalTarea({ isOpen, onClose, tarea, toggleCompletada, editarTarea, eliminarTarea, categorias }) {
  
  const [modoEdicion, setModoEdicion] = useState(false)
  const [textoEditado, setTextoEditado] = useState('')
  const [categoriaEditada, setCategoriaEditada] = useState('')

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Tarea</h2>

        {/* Si está en modo edición muestra input, sino muestra texto */}
        {modoEdicion 
          ? <input value={textoEditado} onChange={(e) => setTextoEditado(e.target.value)} />
          : <p>{tarea?.texto}</p>
        }

        <div className="modal-botones">
          <button className="btn-completar"
            disabled={modoEdicion} // ← se inhabilita en modo edición
            onClick={() => {toggleCompletada(tarea.id);
              onClose()
            }}
          >Completar</button>
        

          <button className="btn-editar" onClick={() => {
            if (modoEdicion) {
              editarTarea(tarea.id, textoEditado, categoriaEditada)
              setModoEdicion(false)
            } else {
              setModoEdicion(true)
              setTextoEditado(tarea.texto)
              setCategoriaEditada(tarea.categoria)
            }
          }}>
            {modoEdicion ? 'Guardar Cambios' : 'Editar'}
          </button>

            {modoEdicion && (
              <select 
                value={categoriaEditada} 
                onChange={(e) => setCategoriaEditada(e.target.value)}
              >
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            )}
            
          <button className="btn-eliminar"
            disabled={modoEdicion}
            onClick={() => {eliminarTarea(tarea.id);
              onClose()
            }}
          >Eliminar</button>

        </div>
      </div>
    </div>
  )
}

export default ModalTarea