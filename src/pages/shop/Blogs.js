import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Blogs = () => {
  return (
    <Container className="my-5">
      <h1>Blog</h1>
      <Row className="mt-4">
        <Col md={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Img variant="top" src="https://www.dfsk.cl/media/we2lnxcv/dfsk-cl_blog_primer-mantenimiento-para-un-auto-nuevo-02.jpg?rmode=max&width=1200&height=700" alt="Mantenimiento de auto" style={{ height: '200px', objectFit: 'cover' }} />
            <Card.Body>
              <Card.Title>5 consejos para el mantenimiento de tu auto</Card.Title>
              <Card.Text>Aprende a cuidar tu vehículo con simples hábitos que alargan su vida útil.</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Img variant="top" src="https://cdn0.uncomo.com/es/posts/0/3/1/como_hacer_un_viaje_largo_en_coche_24130_orig.jpg" alt="Viaje en carretera" style={{ height: '200px', objectFit: 'cover' }} />
            <Card.Body>
              <Card.Title>Preparando tu auto para un viaje largo</Card.Title>
              <Card.Text>Checklist de seguridad antes de salir a la carretera con tu familia.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Blogs;