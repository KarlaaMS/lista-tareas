import './App.css'
import { useState } from 'react'
import {useTareas} from './hooks/useTareas'
import Navbar from './components/Navbar'
import Tablero from './components/Tablero'
import ModalAgregar from './components/ModalAgregar'
import ModalTarea from './components/ModalTarea'
import BarraAcciones from './components/BarraAcciones'

function App() {
  const {
    tareas, 
    categorias, 
    textoArea, 
    categoriaSeleccionada, 
    filtro, 
    setFiltro, 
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
  const [modalTareaAbierto, setModalTareaAbierto] = useState(false)
  const [tareaActiva, setTareaActiva] = useState(null)

  const abrirModalTarea = (tarea) => {
  setTareaActiva(tarea)
  setModalTareaAbierto(true)
}

  return (
    <>
    <Navbar/>
    <BarraAcciones
      onAbrirModal={() => setModalAbierto(true)}
      borrarTodo={borrarTodo}
      filtro={filtro}
      setFiltro={setFiltro}
    />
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
      abrirModalTarea={abrirModalTarea}
      filtro={filtro}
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
    <ModalTarea
      isOpen={modalTareaAbierto}
      onClose={() => setModalTareaAbierto(false)}
      tarea={tareaActiva}
      toggleCompletada={toggleCompletada}
      editarTarea={editarTarea}
      eliminarTarea={eliminarTarea}
      categorias={categorias}
    />
</>
  )
}
export default App
