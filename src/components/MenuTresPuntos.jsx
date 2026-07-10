import { useState } from 'react'
import { MdDelete, MdEdit } from "react-icons/md";
import { AiOutlineMore } from "react-icons/ai";



function MenuTresPuntos({ categoria, eliminarCategoria, editarCategoria }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [modoRenombrar, setModoRenombrar] = useState(false)
  const [nuevoNombre, setNuevoNombre] = useState('')

  return (
    <div className="menu-container">
      <button id="boton-tresPuntos" onClick={() => setMenuAbierto(!menuAbierto)}>
        <AiOutlineMore/>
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
            : <button onClick={() => setModoRenombrar(true)}><MdEdit/> Renombrar</button>
          }

          {/* Opción eliminar */}
          <button onClick={() => {
            if (window.confirm(`¿Estás segura? Se eliminará la columna "${categoria}" y todas sus tareas.`)) {
              eliminarCategoria(categoria)
              setMenuAbierto(false)
            }
          }}><MdDelete />Eliminar columna</button>

        </div>
      )}
    </div>
  )
}

export default MenuTresPuntos