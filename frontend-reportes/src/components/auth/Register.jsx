import React, { useState } from 'react';
import { registrarUsuario } from '../../services/usuarioService';

const Register = () => {
  const [form, setForm] = useState({ nombre: '', correo: '', password: '' });
  const [foto, setFoto] = useState(null);
  const [mensaje, setMensaje] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = e => {
    setFoto(e.target.files[0]);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('nombre', form.nombre);
      formData.append('correo', form.correo);
      formData.append('password', form.password);
      if (foto) formData.append('foto', foto);

      await registrarUsuario(formData, true);
      setMensaje('¡Registro exitoso! Ahora puedes iniciar sesión.');
      setForm({ nombre: '', correo: '', password: '' });
      setFoto(null);
    } catch {
      setMensaje('Error al registrar usuario.');
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 400 }}>
      <h3>Registro</h3>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input className="form-control mb-2" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input className="form-control mb-2" name="correo" placeholder="Correo" value={form.correo} onChange={handleChange} required type="email" />
        <input className="form-control mb-2" name="password" placeholder="password" value={form.password} onChange={handleChange} required type="password" />
        <input className="form-control mb-2" type="file" accept="image/*" onChange={handleFileChange} />
        <button className="btn btn-primary w-100" type="submit">Registrarse</button>
      </form>
      {mensaje && <div className="alert alert-info mt-2">{mensaje}</div>}
    </div>
  );
};

export default Register;