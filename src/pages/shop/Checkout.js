import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { useData } from '../../context/DataContext';

const Checkout = () => {
  const { cart } = useData();
  const navigate = useNavigate();
  const [validated, setValidated] = useState(false);

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  if (cart.length === 0) {
      return <Alert variant="warning" className="my-5 text-center">Debes tener productos en el carrito para ir al Checkout.</Alert>;
  }

  const handleSubmit = (e) => {
    const form = e.currentTarget;
    e.preventDefault();
    if (form.checkValidity() === false) {
      e.stopPropagation();
    } else {
        // Simulación de envío de la orden
        const isSuccess = Math.random() > 0.2; 

        if (isSuccess) {
          navigate('/pago-exitoso');
        } else {
          navigate('/pago-error');
        }
    }
    setValidated(true);
  };

  return (
    <Container className="my-5">
      <h1>Paso 2: Checkout y Pago</h1>
      <Row>
        <Col md={7}>
          <h3 className="mb-3">Información de Envío y Pago</h3>
          <Form noValidate validated={validated} onSubmit={handleSubmit} className="p-4 border rounded shadow bg-white">
            
            <h4 className="border-bottom pb-2 mb-3">1. Envío</h4>
            <Form.Group className="mb-3">
              <Form.Label>Nombre Completo</Form.Label>
              <Form.Control type="text" required placeholder="Ej: Juan Pérez" />
              <Form.Control.Feedback type="invalid">Nombre es requerido.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Dirección</Form.Label>
              <Form.Control type="text" required placeholder="Ej: Av. Siempre Viva 742" />
              <Form.Control.Feedback type="invalid">Dirección es requerida.</Form.Control.Feedback>
            </Form.Group>
            
            <h4 className="border-bottom pb-2 mt-4 mb-3">2. Pago</h4>
            <Form.Group className="mb-3">
              <Form.Label>Número de Tarjeta</Form.Label>
              <Form.Control type="text" required placeholder="XXXX XXXX XXXX XXXX" maxLength="16" pattern="\d{16}" />
              <Form.Control.Feedback type="invalid">Número de tarjeta debe ser de 16 dígitos.</Form.Control.Feedback>
            </Form.Group>

            <Button variant="success" type="submit" className="w-100 mt-4 btn-lg">
              Pagar ${total.toLocaleString('es-CL')}
            </Button>
          </Form>
        </Col>
        <Col md={5}>
          <div className="p-4 border rounded shadow-lg mt-4 mt-lg-0 bg-light">
            <h3>Resumen del Pedido</h3>
            <ul className="list-unstyled">
              {cart.map(item => (
                <li key={item.id} className="d-flex justify-content-between border-bottom py-2">
                  <span>{item.name} x {item.quantity}</span>
                  <span className="fw-bold">${(item.price * item.quantity).toLocaleString('es-CL')}</span>
                </li>
              ))}
            </ul>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-4 text-primary">
              <span>Total Final:</span>
              <span>${total.toLocaleString('es-CL')}</span>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;