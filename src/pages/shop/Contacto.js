import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';

const Contacto = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    // Simulación de envío de formulario, se quita el mensaje después de 5 segundos
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <Container className="my-5" style={{ maxWidth: '600px' }}>
      <h1>Contacto</h1>
      <p className="lead">Completa el siguiente formulario para comunicarte con nosotros:</p>
      
      <Card className="p-4 shadow-sm bg-light">
        {sent && <Alert variant="success" className="text-center">¡Mensaje enviado con éxito! Nos comunicaremos contigo pronto.</Alert>}
        <Form onSubmit={handleSubmit}>
          
          <Form.Group className="mb-3">
            <Form.Label>Nombre:</Form.Label>
            <Form.Control type="text" placeholder="Tu nombre" required />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Email:</Form.Label>
            <Form.Control type="email" placeholder="tu@email.com" required />
          </Form.Group>
          
          <Form.Group className="mb-3">
            <Form.Label>Mensaje:</Form.Label>
            <Form.Control as="textarea" rows={4} placeholder="Escribe tu mensaje aquí" required />
          </Form.Group>
          
          <Button type="submit" variant="primary" className="w-100 mt-3">
            Enviar
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Contacto;