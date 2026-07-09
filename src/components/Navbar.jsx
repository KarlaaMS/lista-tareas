import LogoListaTareas from '../assets/LogoListaTareas.png'
import {useState} from 'react'


function Navbar (){
    const [abierto, setAbierto] = useState(false)

    return (
        <nav>
            <span><img src={LogoListaTareas} alt="Logo"></img></span>
            <h1>Lista de Tareas</h1>


            {/* Links Escritorio */}
            <ul className="escritorio">
                <li><a href="/#ayuda">Ayuda</a></li>
            </ul>
            
            {/* Botón Hamburguesa */}
            <button className="btn-hamburguesa" onClick={()=>setAbierto(!abierto)}>
                {abierto ? '✕' : '☰'}
            </button>

            {/* Links Mobile */}
            {abierto && (
                <ul className="mobile">
                    <li><a href="/#ayuda">Ayuda</a></li>
                </ul>
            )}
        </nav>
    )
}

export default Navbar