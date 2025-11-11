import React from 'react';
import './Menu_PaginaPrincipal.css';

const Menu_PaginaPrincipal = ({ isOpen, onClose }) => {
  return (
    <div className={`menu-lateral ${isOpen ? 'abierto' : 'cerrado'}`}>
      
      




      {/* Contenedor para centrar el menú */}
  <div className="menu-centro">
    <ul className="menu-lista">
      <h3>-      opciones     -</h3>
      <li>Revisados recientemente</li>
      <li>Búsqueda de postulaciones</li>
      <li>Filtrar por empresas</li>
      <li>Configuración</li>
    </ul>
  </div>


      <div className="logo-container">
        <img src="Logo_ContrataPlus1.png" alt="Logo de ContrataPlus" />
      </div>
    </div>
  );
};

export default Menu_PaginaPrincipal;