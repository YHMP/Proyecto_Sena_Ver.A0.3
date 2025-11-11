// Importamos React y los estilos CSS del componente
import React, { useRef } from 'react'
import './LoginPage.css';
import { useNavigate } from 'react-router-dom'; // Importamos este Hook para navegar entre rutas del proyecto
import FormularioLogin from './FormularioLogin';
import FormularioSign from './FormularioSign';
import LogOutButton from './LogOutButton'; // Importamos el botón de cierre de sesión



export default function Formulario() {

  const login = useRef();
  const sign = useRef();

  const callLogin = () => {
    
    if (login.current) {
      login.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const callSign = () => {
    
    if (sign.current) {
      sign.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  
  
  
  return (
    <div className='container-fondo'>
        
        <div className='cont-sign' ref={sign}>
          <div className='container-form'>
              <FormularioSign  callLogin={callLogin}/>
          </div>
        
          <div className='fondo-imagen'>
              <div className='fondo fondo-sign'></div>
          </div>
        </div>

        <div className='cont-login'  ref={login}>
          <div className='fondo-imagen'>
              <div className='fondo fondo-login'></div>
          </div>

          <div className='container-form'>
              <FormularioLogin callSign={callSign}/>
          </div>
        </div>
        <div className='cont-logout'  ref={login}>
          <div className='fondo-imagen'>
              <div className='fondo fondo-logout'></div>
          </div>
        </div>
    </div>
  )
}