import React from 'react';
import { useData } from '../../context/DataContext';
import { Container, Row, Col, ListGroup, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart } = useData();
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return <h2 className="text-center my-5 alert alert-info">El carrito está vacío. ¡Añade productos!</h2>;
  }

  return (
    <Container className="my-5">
      <h1>🛒 Carrito de Compras</h1>
      <Row>
        <Col lg={8}>
          <ListGroup className="shadow-sm">
            {cart.map(item => (
              <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center p-3">
                <div className="d-flex align-items-center">
                    <img src={item.img} alt={item.name} style={{ width: '80px', height: 'auto', marginRight: '15px' }} className="rounded" />
                    <div>
                        <h5 className="mb-1">{item.name}</h5>
                        <p className="mb-0">Cantidad: <span className="fw-bold">{item.quantity}</span></p>
                    </div>
                </div>
                <div className="text-end">
                    <p className="fw-bold fs-5 mb-0">${(item.price * item.quantity).toLocaleString('es-CL')}</p>
                    <small className="text-muted">${item.price.toLocaleString('es-CL')} c/u</small>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
        <Col lg={4}>
          <div className="p-4 border rounded shadow-lg mt-4 mt-lg-0 bg-light">
            <h3>Resumen de Compra</h3>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5 text-success">
              <span>Total a Pagar:</span>
              <span>${total.toLocaleString('es-CL')}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary w-100 mt-3 btn-lg">
              Finalizar Compra
            </Link>
            <Link to="/productos" className="btn btn-outline-secondary w-100 mt-2">
              Seguir Comprando
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;