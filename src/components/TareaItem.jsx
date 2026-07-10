function TareaItem({ tarea, toggleCompletada, abrirModalTarea }) {
    console.log('abrirModalTarea:', abrirModalTarea) // ← agrega esto

  return (
    <div className="tarea-item" onClick={() => abrirModalTarea(tarea)}>
      <p className={tarea.completada ? 'tarea-completada' : ''}>
        {tarea.texto}
      </p>
      <input 
        type="checkbox" 
        checked={tarea.completada} 
        onChange={(e) => {
          e.stopPropagation()
          toggleCompletada(tarea.id)
        }} 
      />
    </div>
  )
}

export default TareaItem