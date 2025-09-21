import React, { useState } from 'react';
import ReporteList from './components/ReporteList';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import ModalAuth from './components/ModalAuth';
import './App.css';
import 'leaflet/dist/leaflet.css'; // ✅ Importa Leaflet CSS
import PerfilUsuario from './components/PerfilUsuario';
import PanelAdmin from './components/admin/PanelAdmin';
import { UserProvider } from './context/UserContext';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalVista, setModalVista] = useState('login');
  const [showPerfil, setShowPerfil] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  const handleLogin = (data) => {
    setUsuario(data.usuario);
    setShowModal(false);
  };

  const handleLogout = () => {
    setUsuario(null);
    setShowPerfil(false);
    setShowAdminPanel(false);
  };

  const handleOpenModal = (vista = 'login') => {
    setModalVista(vista);
    setShowModal(true);
  };

  return (
    <UserProvider>
      <div className="App app-bg">
        {usuario && (
          <button
            className="btn btn-link p-0 perfil-float"
            onClick={() => setShowPerfil(true)}
            title="Mi perfil"
            style={{ zIndex: 1050 }}
          >
            {usuario.foto ? (
              <img src={`http://localhost:3000/${usuario.foto}`} alt="perfil" style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff' }} />
            ) : (
              <img src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png" alt="perfil" style={{ width: 32 }} />
            )}
          </button>
        )}

        {usuario && (
          <button
            className="btn btn-link p-0 cerrar-float"
            onClick={handleLogout}
            title="Cerrar sesión"
            style={{ zIndex: 1050 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#fff" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M10.146 11.354a.5.5 0 0 0 .708-.708L9.707 10H13.5a.5.5 0 0 0 0-1H9.707l1.147-1.146a.5.5 0 1 0-.708-.708l-2 2a.5.5 0 0 0 0 .708l2 2z"/>
              <path fillRule="evenodd" d="M4.5 15A1.5 1.5 0 0 1 3 13.5v-11A1.5 1.5 0 0 1 4.5 1h7A1.5 1.5 0 0 1 13 2.5V6a.5.5 0 0 1-1 0V2.5a.5.5 0 0 0-.5-.5h-7a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V10a.5.5 0 0 1 1 0v3.5A1.5 1.5 0 0 1 11.5 15h-7z"/>
            </svg>
          </button>
        )}

        {usuario && usuario.rol === 'admin' && !showAdminPanel && (
          <button
            className="btn btn-warning admin-float"
            style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 1050 }}
            onClick={() => setShowAdminPanel(true)}
          >
            Panel de administración
          </button>
        )}

        <header className="water-header py-4 mb-4 position-relative">
          <div>
            <img src="https://cdn-icons-png.flaticon.com/512/728/728093.png" alt="Flow Agua Logo" className="water-logo me-2" />
            <h1 className="water-title d-inline-block mb-0">Flow Agua</h1>
          </div>
          <p className="water-subtitle">Reportes ciudadanos de agua y ambiente</p>
        </header>
        
        {showPerfil ? (
          <PerfilUsuario usuario={usuario} onVolver={() => setShowPerfil(false)} />
        ) : showAdminPanel && usuario && usuario.rol === 'admin' ? (
          <PanelAdmin />
        ) : (
          <>
            <ReporteList usuario={usuario} onLoginClick={() => handleOpenModal('login')} />
            <ModalAuth show={showModal} onClose={() => setShowModal(false)}>
              {modalVista === 'login' ? (
                <>
                  <Login onLogin={handleLogin} />
                  <div className="text-center mt-2">
                    ¿No tienes cuenta?{' '}
                    <button className="btn btn-link p-0" onClick={() => setModalVista('register')}>Regístrate aquí</button>
                  </div>
                </>
              ) : (
                <>
                  <Register />
                  <div className="text-center mt-2">
                    ¿Ya tienes cuenta?{' '}
                    <button className="btn btn-link p-0" onClick={() => setModalVista('login')}>Inicia sesión</button>
                  </div>
                </>
              )}
            </ModalAuth>
          </>
        )}
      </div>
    </UserProvider> 
  );
}

export default App;