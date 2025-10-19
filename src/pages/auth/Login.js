import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { setUser } = useData();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simulación de autenticación (Usa estas credenciales)
    if (email === 'admin@tienda.cl' && password === '1234') {
      setUser({ name: 'Administrador', role: 'admin' });
      navigate('/admin');
    } else if (email === 'user@tienda.cl' && password === '1234') {
      setUser({ name: 'Usuario', role: 'user' });
      navigate('/');
    } else {
      setError('Credenciales incorrectas. Intenta con admin@tienda.cl / 1234 o user@tienda.cl / 1234');
    }
  };

  return (
    <Container className="my-5" style={{ maxWidth: '400px' }}>
      <h2 className="text-center mb-4">Inicio de Sesión</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control 
            type="email" 
            placeholder="Correo electrónico" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control 
            type="password" 
            placeholder="Contraseña" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>
        
        <Button variant="primary" type="submit" className="w-100 mt-3">
          Iniciar Sesión
        </Button>
      </Form>
    </Container>
  );
};

export default Login;