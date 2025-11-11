// Importamos React y los estilos correspondientes
import './FAQ.css'; // Importamos los estilos para esta página
import perfil from '../assets/perfil.png'; // Hay que asegurarse de tener una imagen de perfil en esta ruta para que funcione correctamente el botón de perfil
import Menu_PaginaPrincipal from './Menu_PaginaPrincipal'; // Importa el menú desplegable
import React, { useState } from 'react'; // Importamos React y useState para manejar el estado del menú
import { useNavigate } from 'react-router-dom'; // Importamos este Hook para navegar entre rutas del proyecto

// Componente funcional de la Página de Preguntas Frecuentes respecto a nuestra plataforma 
const FAQ = () => {
  const navigate = useNavigate(); // useNavigate nos da acceso al método para redirigir a diferentes rutas dentro del proyecto
  const irAPaginaPrincipal = () => {
    // Esta función redirige al usuario a la ruta "/PaginaPrincipal" dentro del proyecto
    navigate('/PaginaPrincipal');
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
          <button className="boton-menu" onClick={irAPaginaPrincipal}>Inicio</button>
          <button className="boton-menu" onClick={irAAbout_us}>Acerca de nosotros</button>
          <button className="boton-menu" onClick={irACrear_post}>Crear postulación de empleo</button>
          <button className="boton-menu">Preguntas frecuentes</button>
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
        <h1>ʙɪᴇɴᴠᴇɴɪᴅᴏ ᴀ ᴄᴏɴᴛʀᴀᴛᴀᴘʟᴜꜱ, ᴇɴ ᴇꜱᴛᴀ ᴘáɢɪɴᴀ ᴠᴀᴍᴏꜱ ᴀ ᴘʀᴇꜱᴇɴᴛᴀʀ ᴍáꜱ ɪɴꜰᴏʀᴍᴀᴄɪóɴ ᴀᴄᴇʀᴄᴀ ᴅᴇ ɴᴏꜱᴏᴛʀᴏꜱ :)</h1>
        <h4>ⲯ﹍︿﹍︿﹍ 𝙰𝚞𝚗𝚚𝚞𝚎 𝚎𝚜𝚝𝚊𝚖𝚘𝚜 𝚎𝚗 𝚎𝚝𝚊𝚙𝚊 𝚍𝚎 𝚍𝚎𝚜𝚊𝚛𝚛𝚘𝚕𝚕𝚘, 𝚙𝚕𝚊𝚗𝚎𝚊𝚖𝚘𝚜 𝚙𝚘𝚍𝚎𝚛 𝚍𝚊𝚛 𝚊 𝚌𝚘𝚗𝚘𝚌𝚎𝚛 𝚝𝚘𝚍𝚘 𝚝𝚒𝚙𝚘 𝚍𝚎 𝚎𝚖𝚙𝚕𝚎𝚘𝚜 𝚙𝚊𝚛𝚊 𝚌𝚊𝚍𝚊 𝚜𝚎𝚌𝚝𝚘𝚛 ﹍ⲯ﹍ⲯ﹍︿﹍☼</h4>
      </main>

      <main className="descripcion-principal">
        <h3>✅ ¿Quiénes somos? ✅</h3>
        <h5>a</h5>
      </main>

      <main className="descripcion-principal">
        <h3>🦾 ¿Cuál es nuestra misión y visión? 🦾</h3>
        <h5>a</h5>
      </main>

      <main className="descripcion-principal">
        <h3>📈 ¿Qué planeamos en futuras versiones? 📈</h3>
        <h5>a</h5>
      </main>

      <main className="descripcion-principal">
        <h3>💸 ¿Quiénes nos patrocinan? 💸</h3>
        <h5>a</h5>
      </main>

    </div>
  );

}

// Exportamos el componente para usarlo en App.jsx u otras partes
export default FAQ;
