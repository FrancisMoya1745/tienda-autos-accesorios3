import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Register = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <Container className="my-5" style={{ maxWidth: '400px' }}>
      <h2 className="text-center mb-4">Registro de Usuario</h2>
      
      {success && (
        <Alert variant="success" className="text-center">
          ¡Registro exitoso! Ya puedes <Link to="/login">iniciar sesión</Link>.
        </Alert>
      )}

      <Form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control type="text" placeholder="Tu nombre completo" required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Correo electrónico" required />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control type="password" placeholder="Contraseña" required minLength="6" />
        </Form.Group>
        
        <Button variant="success" type="submit" className="w-100 mt-3" disabled={success}>
          Registrarse
        </Button>
      </Form>
    </Container>
  );
};

export default Register;