function TareaItem({ tarea, toggleCompletada }) {

    return (
    <div className="tarea-item" onClick={console.log('Tarea clickeada')}>
        <p className={tarea.completada ? 'tarea-completada' : ''}>{tarea.texto}</p>
      <input 
        type="checkbox" 
        checked={tarea.completada} 
        onChange={(e) => {
            e.stopPropagation();
            toggleCompletada(tarea.id)
        }} 
      />
    </div>
  )
}
export default TareaItem