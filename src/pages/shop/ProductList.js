import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Container, Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ProductList = ({ filter }) => {
  const { products, addToCart } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Lógica de filtrado
  const filteredProducts = products.filter(product => {
    if (filter === 'ofertas' && !product.isOffer) return false;
    if (selectedCategory !== 'Todos' && product.category !== selectedCategory) return false;

    const lowerSearchTerm = searchTerm.toLowerCase();
    if (searchTerm && !(product.name.toLowerCase().includes(lowerSearchTerm) || product.description.toLowerCase().includes(lowerSearchTerm))) {
      return false;
    }

    return true;
  });

  const categories = ['Todos', ...new Set(products.map(p => p.category))];

  const ProductCard = ({ product }) => (
    <Col lg={4} md={6} sm={12} className="mb-4">
      <Card className="h-100 shadow-sm position-relative">
        <Card.Img variant="top" src={product.img} alt={product.name} />
        <Card.Body className="d-flex flex-column">
          <Card.Title>{product.name}</Card.Title>
          <Card.Text>
            {product.description.substring(0, 80)}...
            <p className="fw-bold mt-2 fs-5 text-primary">${product.price.toLocaleString('es-CL')}</p>
          </Card.Text>
          <div className="d-flex justify-content-between mt-auto">
            <Button variant="primary" onClick={() => addToCart(product)}>
              Añadir al 🛒
            </Button>
            <Link to={`/productos/${product.id}`} className="btn btn-outline-secondary">Detalle</Link>
          </div>
        </Card.Body>
        {product.isOffer && <Badge bg="danger" className="position-absolute top-0 end-0 m-2">OFERTA</Badge>}
      </Card>
    </Col>
  );

  return (
    <Container className="my-5">
      <h1>{filter === 'ofertas' ? 'Ofertas Especiales' : 'Productos'}</h1>
      <p>Explora nuestra selección de accesorios y repuestos para tu auto.</p>
      
      <Row className="mb-4 p-3 bg-light rounded shadow-sm">
        <Col md={6} className="mb-3 mb-md-0">
          <Form.Control
            type="text"
            placeholder="Buscar producto por nombre o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <Form.Select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      <Row className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <Col><p className="text-center alert alert-warning">No se encontraron productos con estos criterios.</p></Col>
        )}
      </Row>
    </Container>
  );
};

export default ProductList;