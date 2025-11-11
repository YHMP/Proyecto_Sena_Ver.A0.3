// Importamos React y los estilos correspondientes
import './Crear_post.css'; // Importamos los estilos para esta página
import perfil from '../assets/perfil.png'; // Hay que asegurarse de tener una imagen de perfil en esta ruta para que funcione correctamente el botón de perfil
import Menu_PaginaPrincipal from './Menu_PaginaPrincipal'; // Importa el menú desplegable para la navegación de la página para crear postulaciones de empleo
import React, { useState } from 'react'; // Importamos React y useState para manejar el estado del menú
import { useNavigate } from 'react-router-dom'; // Importamos este Hook para navegar entre rutas del proyecto

// Componente funcional de la Página "Crear Postulación de Empleo" dentro de nuestro proyecto
const Crear_post = () => {
  const navigate = useNavigate(); // useNavigate nos da acceso al método para redirigir a diferentes rutas dentro del proyecto
      const irAFAQ = () => {
        // Esta función redirige al usuario a la ruta "/FAQ" dentro del proyecto
        navigate('/FAQ');
      };
      const irAPaginaPrincipal = () => {
        // Esta función redirige al usuario a la ruta "/PaginaPrincipal" dentro del proyecto
        navigate('/PaginaPrincipal');
      };
      const irAAbout_us = () => {
        // Esta función redirige al usuario a la ruta "/About_us" dentro del proyecto
        navigate('/About_us');
      };

      const irALoginPage = () => {
    navigate('/');
  };


  
  const [menuAbierto, setMenuAbierto] = useState(false);
  const toggleMenu = () => {
    setMenuAbierto(prev => !prev); // invierte el valor actual
  };
  return (
    <div className="pagina-principal">
      {/* Botón visible para desplegar/retraer el menú */}
      <button className="boton-toggle-menu" onClick={toggleMenu}>
      🍔
      </button>
      {/* Menú lateral controlado por el estado */}
      <Menu_PaginaPrincipal isOpen={menuAbierto} onClose={toggleMenu} />


{/* Encabezado con los botones decorativos */}

<header className="encabezado">

  <div className="contenedor-buscador">
    <input type="search" className="buscador" placeholder="Buscar:" />
  </div>

        <div className="botones-superiores">
          <button className="boton-menu" onClick={irAPaginaPrincipal}>Inicio</button>
          <button className="boton-menu" onClick={irAAbout_us}>Acerca de nosotros</button>
          <button className="boton-menu">Crear postulación de empleo</button>
          <button className="boton-menu" onClick={irAFAQ}>Preguntas frecuentes</button>
          <button className="boton-menu" onClick={irALoginPage}>Cerrar sesión</button>

        { /* Nuevo botón circular con imagen de perfil */}
        <button className="btn-perfil">

          <img src={perfil} alt="Perfil" />

        </button>
        </div>
      </header>

      {/* Cuerpo de la página con información correspondiente de nuestra plataforma*/}
      <main className="contenido-principal-nueva_postulacion">
        <p>En Ésta página de nuestro proyecto vamos a poder crear postulaciones de empleo nuevas.</p>
      </main>

      <main className="contenido-principal-nueva_postulacion">
        <p>Podrás ingresar los datos necesarios para crear una nueva postulación de empleo.</p>
      </main>

        

      <button className="boton-menu-nueva_postulacion">Crear nueva postulación de empleo</button>
      
    </div>
  );

}


export default Crear_post;