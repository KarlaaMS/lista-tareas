function TareaItem({ tarea, toggleCompletada, abrirModalTarea }) {

  return (
    <div className="tarea-item" onClick={() => abrirModalTarea(tarea)}>
      <p className={tarea.completada ? 'tarea-completada' : ''}>
        {tarea.texto}
      </p>
    </div>
  )
}

export default TareaItem