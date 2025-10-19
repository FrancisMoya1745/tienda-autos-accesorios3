import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Button, Alert, Badge } from 'react-bootstrap';
import { useData } from '../../context/DataContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { getProductById, addToCart } = useData();
  const product = getProductById(id);

  if (!product) {
    return <Alert variant="danger" className="my-5 text-center">Producto no encontrado.</Alert>;
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={6}>
          <img src={product.img} alt={product.name} className="img-fluid rounded shadow-lg" />
        </Col>
        <Col md={6}>
          <h1 className="display-4">{product.name}</h1>
          <p>Categoría: <span className="fw-bold">{product.category}</span></p>
          {product.isOffer && <Badge bg="danger" className="mb-3 fs-6">¡OFERTA ESPECIAL!</Badge>}
          
          <h2 className="text-success my-3">${product.price.toLocaleString('es-CL')}</h2>
          
          <p className="lead">{product.description}</p>
          
          <p className="mt-4">
            **Stock Disponible:** <span className={`fw-bold ms-2 ${product.stock > 5 ? 'text-success' : 'text-danger'}`}>
              {product.stock} unidades
            </span>
          </p>

          <Button 
            variant="primary" 
            size="lg" 
            className="mt-4 w-100" 
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? 'Añadir al Carrito' : 'Agotado'}
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;