    
import React, { useRef } from 'react'
import './LogOutButton.css'
import { useNavigate } from 'react-router-dom'; // Importamos este Hook para navegar entre rutas del proyecto

export default function LogOutButton() {
    const navigate = useNavigate();
    const buttonRef = useRef(null);

    const handleLogOut = () => {
        // Aquí puedes realizar la lógica de cierre de sesión
        console.log("Cerrando sesión...");
        navigate('/'); // Redirigir a la página de inicio de sesión
    }

    return (
        <button className="logout-button" onClick={handleLogOut} ref={buttonRef}>
            Cerrar Sesión
        </button>
    )

    
}
