import { useState } from 'react'

function MenuTresPuntos({ categoria, eliminarCategoria, editarCategoria }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [modoRenombrar, setModoRenombrar] = useState(false)
  const [nuevoNombre, setNuevoNombre] = useState('')

  return (
    <div className="menu-container">
      <button onClick={() => setMenuAbierto(!menuAbierto)}>
        ⋯
      </button>

      {menuAbierto && (
        <div className="menu-opciones">
          
          {/* Opción renombrar */}
          {modoRenombrar 
            ? <div>
                <input 
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                  placeholder="Nuevo nombre"
                />
                <button onClick={() => {
                  editarCategoria(categoria, nuevoNombre)
                  setModoRenombrar(false)
                  setNuevoNombre('')
                  setMenuAbierto(false)
                }}>Guardar</button>
              </div>
            : <button onClick={() => setModoRenombrar(true)}>✏️ Renombrar</button>
          }

          {/* Opción eliminar */}
          <button onClick={() => {
            if (window.confirm(`¿Estás segura? Se eliminará la columna "${categoria}" y todas sus tareas.`)) {
              eliminarCategoria(categoria)
              setMenuAbierto(false)
            }
          }}>🗑️ Eliminar columna</button>

        </div>
      )}
    </div>
  )
}

export default MenuTresPuntos