import {useState, useEffect} from 'react'

export function useTareas(){
    const [tareas, setTareas] = useState([]) // Lista de tareas
    const [textoArea, setTextoArea] = useState('') // Tarea en el area de texto
    const [nextId, setNextId] = useState(1); // ID para la siguiente tarea, incremental
    const [categorias, setCategorias] = useState(['Sin Categoría']) // Lista de categorías
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Sin Categoría') // Categoría seleccionada en el select
    const [filtro, setFiltro] = useState('todas') // Filtro de las tareas

    /* CARGA DE LOCALSTORAGE */

    useEffect(() => {
        const tareasGuardadas = localStorage.getItem('tareas')
        if (tareasGuardadas) setTareas(JSON.parse(tareasGuardadas))

        const categoriasGuardadas = localStorage.getItem('categorias')
        if (categoriasGuardadas) setCategorias(JSON.parse(categoriasGuardadas))
    }, []) // array vacío = solo se ejecuta una vez al cargar

    /* MANEJO DE LOCALSTORAGE */

    useEffect(() => {
        localStorage.setItem('tareas', JSON.stringify(tareas)) // Guardar tareas en localStorage
    }, [tareas]); 

    useEffect(()=> {
        localStorage.setItem('categorias', JSON.stringify(categorias)) // Guardar categorías en localStorage
    }, [categorias]); 

    /* FUNCIONES PARA MANEJAR TAREAS Y CATEGORÍAS */

    const agregarTarea = (e) => { // Función para agregar una nueva tarea

        if (!textoArea.trim()) return alert ('No puedes agregar una tarea vacía'); // Validación area de texto vacía

        const nuevaTarea = { // Agregar nueva tarea componente
            id: nextId,
            texto: textoArea,
            categoria: categoriaSeleccionada,
            completada: false
        }; 

        setTareas(tareasActuales => [...tareasActuales, nuevaTarea]); // Agregar nueva tarea al estado de tareas
        setNextId(nextId + 1); // Id incremental
        setTextoArea(''); // Vaciar area de texto
        setCategoriaSeleccionada('Sin Categoría'); // Resetear categoría seleccionada
    }

    const eliminarTarea = (id) => { // Función para eliminar una tarea por su ID
        const tareasActualizadas = tareas.filter(tarea => tarea.id !== id); // Filtrar tareas para eliminar la tarea con el ID especificado
        setTareas(tareasActualizadas); // Actualizar el estado de tareas con la lista filtrada
    };

    const editarTarea = (id, nuevoTexto, nuevaCategoria) => { // Función para actualizar una tarea por su ID
        const tareasActualizadas = tareas.map(tarea => {
            if (tarea.id === id){
                return {...tarea, texto: nuevoTexto, categoria: nuevaCategoria} // Actualizar el texto y la categoría
            }
           return tarea;  
        })

        setTareas(tareasActualizadas) // Actualizar el estado de tareas con la lista actualizada
    }

    const toggleCompletada = (id) => { // Función para alternar el estado de completada de una tarea por su ID
        const tareasActualizadas = tareas.map(tarea => {
            if (tarea.id === id){  
                return {...tarea, completada: !tarea.completada} // Alternar el estado de completada
    }
    return tarea;
        })

        setTareas(tareasActualizadas) // Actualizar el estado de tareas con la lista actualizada
    }


     const agregarCategoria = (nuevaCategoria) => { // Función para agregar una nueva categoría
        if (!nuevaCategoria.trim()) return alert('No puedes agregar una categoría vacía'); // Validación categoría vacía
        if (categorias.includes(nuevaCategoria)) return alert('La categoría ya existe'); // Validación tareas existentes 

        setCategorias(categoriasActuales => [...categoriasActuales, nuevaCategoria]); // Agregar nueva categoría al estado de categorías
    };

    const eliminarCategoria = (categoria) => { // Función para eliminar una categoría
        const categoriasActualizadas = categorias.filter(cat => cat !== categoria);
        const tareasActualizadas = tareas.filter(cat => cat.categoria !== categoria); // Filtrar tareas para eliminar las que pertenecen a la categoría eliminada
        setTareas(tareasActualizadas); 
        setCategorias(categoriasActualizadas); // Actualizar el estado de categorías con la lista filtrada
        setCategoriaSeleccionada('Sin Categoría'); // Resetear categoría seleccionada
    }

    const editarCategoria = (categoria, nuevaCategoria) => { // Función para actualizar una categoría
        if (!nuevaCategoria.trim()) return alert('No puedes dejar la categoría vacía');

        const categoriasActualizadas = categorias.map(cat => {
            if (cat === categoria) {
                return nuevaCategoria; // Actualizar la categoría
            }
            return cat; // Mantener la categoría sin cambios
        });

        const tareasActualizadas = tareas.map(tarea => 
            tarea.categoria === categoria 
            ? {...tarea, categoria: nuevaCategoria }// Actualizar la categoría de las tareas que pertenecen a la categoría editada
                : tarea 
            )

        setCategorias(categoriasActualizadas);
        setTareas(tareasActualizadas)
    }

    const borrarTodo = () => {
        setTareas([])
        setCategorias(['Sin Categoría'])
        setCategoriaSeleccionada('Sin Categoría')
        localStorage.removeItem('tareas')
        localStorage.removeItem('categorias')
    }
        
    return {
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
        eliminarTarea,
        agregarTarea,
        agregarCategoria, 
        editarTarea, 
        toggleCompletada, 
        eliminarCategoria,
        editarCategoria, 
        borrarTodo
    }
}