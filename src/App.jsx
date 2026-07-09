import './App.css'
import { useState } from 'react'
import {useTareas} from './hooks/useTareas'
import Navbar from './components/Navbar'
import Tablero from './components/Tablero'
import ModalAgregar from './components/ModalAgregar'

function App() {
  const {
    tareas, 
    categorias, 
    textoArea, 
    categoriaSeleccionada, 
    setTareas, 
    setTextoArea, 
    setCategoriaSeleccionada, 
    setCategorias,
    agregarTarea,
    eliminarTarea,
    editarTarea,
    agregarCategoria,
    eliminarCategoria,
    editarCategoria,
    toggleCompletada,
    borrarTodo
  } = useTareas() // Hook personalizado para manejar el estado de tareas y categorías

  const [modalAbierto, setModalAbierto] = useState(false) 
  return (
    <>
    <Navbar/>
    <Tablero
      tareas={tareas}
      categorias={categorias}
      toggleCompletada={toggleCompletada}
      eliminarTarea={eliminarTarea}
      editarTarea={editarTarea}
      agregarCategoria={agregarCategoria}
      eliminarCategoria={eliminarCategoria}
      editarCategoria={editarCategoria}
      borrarTodo={borrarTodo}
    />
    <ModalAgregar
      isOpen={modalAbierto}
      onClose={() => setModalAbierto(false)}
      categorias={categorias}
      textoArea={textoArea}
      setTextoArea={setTextoArea}
      categoriaSeleccionada={categoriaSeleccionada}
      setCategoriaSeleccionada={setCategoriaSeleccionada}
      agregarTarea={agregarTarea}
      agregarCategoria={agregarCategoria}
    />
    <button onClick={() => setModalAbierto(true)}>
  Agregar Nueva Tarea
</button>
    </>
      )
}

export default App
