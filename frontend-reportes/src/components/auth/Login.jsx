import React, { useState } from 'react';
import { loginUsuario } from '../../services/usuarioService';

const Login = ({ onLogin }) => {
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const data = await loginUsuario(correo, contraseña);
      localStorage.setItem('token', data.token);
      setMensaje('¡Login exitoso!');
      if (onLogin) onLogin(data);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
    } catch {
      setMensaje('Credenciales incorrectas.');
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 400 }}>
      <h3>Iniciar Sesión</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Correo" value={correo} onChange={e => setCorreo(e.target.value)} required type="email" />
        <input className="form-control mb-2" placeholder="Contraseña" value={contraseña} onChange={e => setContraseña(e.target.value)} required type="password" />
        <button className="btn btn-primary w-100" type="submit">Ingresar</button>
      </form>
      {mensaje && <div className="alert alert-info mt-2">{mensaje}</div>}
    </div>
  );
};

export default Login;