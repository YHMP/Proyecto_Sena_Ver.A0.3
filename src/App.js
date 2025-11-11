
import React from 'react';  
import LoginPage from './components/LoginPage/LoginPage'; // Importamos el componente de inicio de sesión, el cuál será la primera página que se mostrará en pantalla al inicial el software
import About_us from './components/About_us';
import PaginaPrincipal from './components/PaginaPrincipal'; // Importa el componente principal de la página
import Crear_post from './components/Crear_post';
import FAQ from './components/FAQ'; // Importa el componente de Preguntas Frecuentes
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Importamos el componente Router y las rutas para poder navegar entre componentes del proyecto




function App() {
  return (
    <>
      <Router>
        {/* Routes es el contenedor de todas tus rutas */}
        <Routes>
          <Route path ="/" element={<LoginPage />} />
          <Route path="/PaginaPrincipal" element={<PaginaPrincipal />} />
          <Route path="/About_us" element={<About_us />} />
          <Route path="/Crear_post" element={<Crear_post />} />
          <Route path="/FAQ" element={<FAQ />} />
        </Routes>
      </Router>

    </>
  );
}

export default App;