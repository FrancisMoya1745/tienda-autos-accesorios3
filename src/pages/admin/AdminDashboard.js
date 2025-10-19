import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useData } from '../../context/DataContext';

const AdminDashboard = () => {
  const { products } = useData();
  const criticalStock = products.filter(p => p.stock < 5).length; 

  return (
    <Container className="my-5">
      <h1 className="mb-4">🏠 Dashboard Administrativo</h1>
      <Row>
        <Col md={4} className="mb-4">
          <Card className="bg-primary text-white shadow-sm">
            <Card.Body>
              <Card.Title className="fs-1">{products.length}</Card.Title>
              <Card.Text>Total de Productos</Card.Text>
              <Link to="/admin/productos" className="btn btn-light btn-sm">Gestionar Productos</Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="bg-success text-white shadow-sm">
            <Card.Body>
              <Card.Title className="fs-1">12</Card.Title> 
              <Card.Text>Órdenes Pendientes (Mock)</Card.Text>
              <Link to="/admin/ordenes" className="btn btn-light btn-sm">Ver Órdenes</Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="bg-danger text-white shadow-sm">
            <Card.Body>
              <Card.Title className="fs-1">{criticalStock}</Card.Title> 
              <Card.Text>Productos en Stock Crítico</Card.Text>
              <Link to="/admin/productos" className="btn btn-light btn-sm">Revisar Stock</Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <h3 className="mb-3">Módulos de Gestión</h3>
          <div className="list-group shadow-sm">
            <Link to="/admin/productos" className="list-group-item list-group-item-action">
                <i className="bi bi-box me-2"></i> Gestión de Productos (CRUD)
            </Link>
            <div className="list-group-item list-group-item-secondary">Gestión de Órdenes (Pendiente)</div>
            <div className="list-group-item list-group-item-secondary">Gestión de Usuarios (Pendiente)</div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;