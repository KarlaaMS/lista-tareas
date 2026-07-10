import { useState } from 'react'

function ModalAgregar({ isOpen, onClose, categorias, textoArea, setTextoArea, categoriaSeleccionada, setCategoriaSeleccionada, agregarTarea, agregarCategoria }) {

  const [nuevaCategoria, setNuevaCategoria] = useState('')
  const [mostrarInputCategoria, setMostrarInputCategoria] = useState(false)

  if (!isOpen) return null // si está cerrado no muestra nada

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Agregar Nueva Tarea</h2>

        {/* Input tarea */}
        <label>Tarea</label>
        <input 
          type="text"
          value={textoArea}
          onChange={(e) => setTextoArea(e.target.value)}
        />

        {/* Select categoría */}
        <label>Categoría</label>
        <select value={categoriaSeleccionada} 
        onChange={(e) => {
            if (e.target.value === 'nueva'){
                setMostrarInputCategoria(true)
            } else {
                setCategoriaSeleccionada(e.target.value)
                setMostrarInputCategoria(false)
            }
        }}>
          {categorias.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
          <option value="nueva">+ Nueva Categoría</option>
        </select>

        {/* Input para nueva categoría */}
        {mostrarInputCategoria && (
            <div className="agregar">
                <input
                    type="text"
                    placeholder="Nueva Categoría"
                    value={nuevaCategoria}
                    onChange={(e) => setNuevaCategoria(e.target.value)}
                />
                <button className="btn-categoria" onClick={() => {
                    agregarCategoria(nuevaCategoria)
                    setCategoriaSeleccionada(nuevaCategoria)
                    setNuevaCategoria('')
                    setMostrarInputCategoria(false)
                }}>Agregar Categoría</button>
            </div>
        )}
        <button className="btn-guardar" onClick={() => {
            agregarTarea()
            onClose()
        }}>Guardar</button>
      </div>
    </div>
  )
}

export default ModalAgregar