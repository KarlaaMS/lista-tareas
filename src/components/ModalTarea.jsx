function ModalTarea({ isOpen, onClose, tarea, toggleCompletada, editarTarea, eliminarTarea, categorias }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Tarea</h2>
        <p>{tarea?.texto}</p>
      </div>
    </div>
  )
}

export default ModalTarea