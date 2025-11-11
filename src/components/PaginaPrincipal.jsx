// Importamos React y los estilos correspondientes
import './PaginaPrincipal.css'; // Importamos los estilos para esta página
import perfil from '../assets/perfil.png'; // Hay que asegurarse de tener una imagen de perfil en esta ruta para que funcione correctamente el botón de perfil
import Menu_PaginaPrincipal from './Menu_PaginaPrincipal'; // Importa el menú desplegable
import React, { useState } from 'react'; // Importamos React y useState para manejar el estado del menú
import { useNavigate } from 'react-router-dom'; // Importamos este Hook para navegar entre rutas del proyecto

// Componente funcional de la Página Principal
const PaginaPrincipal = () => {
  const navigate = useNavigate(); // useNavigate nos da acceso al método para redirigir a diferentes rutas dentro del proyecto
    const irAFAQ = () => {
      // Esta función redirige al usuario a la ruta "/FAQ" dentro del proyecto
      navigate('/FAQ');
    };
    const irACrear_post = () => {
      // Esta función redirige al usuario a la ruta "/crear-postulacion" dentro del proyecto
      navigate('/Crear_post');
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
          <button className="boton-menu">Inicio</button>
          <button className="boton-menu" onClick={irAAbout_us}>Acerca de nosotros</button>
          <button className="boton-menu" onClick={irACrear_post}>Crear postulación de empleo</button>
          <button className="boton-menu" onClick={irAFAQ}>Preguntas frecuentes</button>
          <button className="boton-menu" onClick={irALoginPage}>Cerrar sesión</button>

        { /* Nuevo botón circular con imagen de perfil */}
        <button className="btn-perfil">

          <img src={perfil} alt="Perfil" />

        </button>
        </div>
      </header>
      


      {/* Contenido visible detrás del menú */}
      <div className="contenido"></div>


      
      {/* Cuerpo de la página con mensaje de bienvenida */}
      <main className="contenido-principal">

        <h1>Bienvenido a ContrataPlus :)</h1>
        <h6>Tu plataforma confiable para la contratación inteligente de personal. Nuestra plataforma busca crecer para dar el mejor servicio posible si se requiere encontrar un empleo de manera eficaz.</h6>

      </main>

      <main className="contenido-principal">

        <h3>Aunque estamos en etapa de desarrollo, planeamos poder dar a conocer todo tipo de empleos para cada sector</h3>
        

      </main>
    </div>
  );

}

// Exportamos el componente para usarlo en App.jsx u otras partes
export default PaginaPrincipal;
