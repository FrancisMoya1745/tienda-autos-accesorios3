import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Carousel } from 'react-bootstrap';
import { useData } from '../../context/DataContext';
import { FaBus, FaOilCan, FaCar, FaWrench } from 'react-icons/fa'; // Iconos reales de Font Awesome
const Home = () => {
  const { products, addToCart } = useData();
  const highlightedProducts = products.filter(p => p.isOffer).slice(0, 4); // Más productos en oferta

  // Define algunas categorías con iconos y descripciones (Usando iconos válidos)
  const categories = [
    { name: 'Neumáticos', icon: <FaBus size={40} className="mb-3 text-primary" />, description: 'Agarre perfecto para cada camino.' }, // Usamos FaBus (rueda visible) en lugar de FaTire
    { name: 'Lubricantes', icon: <FaOilCan size={40} className="mb-3 text-success" />, description: 'Protección y rendimiento para tu motor.' },
    { name: 'Accesorios', icon: <FaCar size={40} className="mb-3 text-info" />, description: 'Estilo y comodidad en cada viaje.' },
    { name: 'Repuestos', icon: <FaWrench size={40} className="mb-3 text-warning" />, description: 'Componentes originales para tu vehículo.' }, // Usamos FaWrench en lugar de FaTools
  ];

  const ProductCard = ({ product }) => (
    <Col lg={3} md={4} sm={6} xs={12} className="mb-4">
      <Card className="h-100 shadow-sm border-0 transform-on-hover">
        <div style={{ height: '180px', overflow: 'hidden' }}>
          <Card.Img 
            variant="top" 
            src={product.img} 
            alt={product.name} 
            style={{ objectFit: 'cover', height: '100%', width: '100%' }} 
          />
        </div>
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-truncate">{product.name}</Card.Title>
          <Card.Text className="text-muted small mb-2">{product.description.substring(0, 60)}...</Card.Text>
          <p className="fw-bold mt-auto text-danger fs-5">${product.price.toLocaleString('es-CL')}</p>
          <div className="d-flex justify-content-between">
            <Button variant="primary" size="sm" onClick={() => addToCart(product)}>
              Añadir 🛒
            </Button>
            <Link to={`/productos/${product.id}`} className="btn btn-outline-secondary btn-sm">Ver Detalle</Link>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );

  return (
    <Container fluid className="p-0">
      {/* Sección Hero con Carrusel */}
      <Carousel controls={false} indicators={false} className="mb-5 shadow-lg">
        <Carousel.Item style={{ height: '500px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover"
            src="https://www.autobild.es/sites/autobild.es/public/styles/480x270/public/dc/fotos/BMW_M3_2020_02.jpg?itok=yJ6j1B4W"
            alt="Primer slide de autos"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 p-4 rounded">
            <h1 className="display-3 fw-bold">Potencia y Estilo en Cada Curva</h1>
            <p className="lead">Descubre nuestra exclusiva selección de autos y accesorios premium.</p>
            <Link to="/productos" className="btn btn-warning btn-lg mt-3">Explorar Productos</Link>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item style={{ height: '500px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover"
            src="https://hips.hearstapps.com/hmg-prod/images/accesorios-coche-01-1579201588.jpg"
            alt="Segundo slide de accesorios"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 p-4 rounded">
            <h1 className="display-3 fw-bold">Equipa Tu Vehículo al Máximo</h1>
            <p className="lead">Desde neumáticos de alto rendimiento hasta gadgets innovadores.</p>
            <Link to="/ofertas" className="btn btn-danger btn-lg mt-3">Ver Ofertas</Link>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <Container className="my-5">
        {/* Sección de Sobre Nosotros Mejorada */}
        <Row className="align-items-center mb-5 p-4 bg-light rounded shadow-sm">
          <Col md={6} className="text-center text-md-start">
            <h2 className="display-5 fw-bold text-primary mb-3">Tu Socio Confiable en el Mundo Automotriz</h2>
            <p className="lead">
              En **Autos & Accesorios**, somos apasionados por los vehículos. Con más de 10 años de experiencia,
              ofrecemos productos de la más alta calidad y un servicio al cliente excepcional para que tu auto siempre
              esté en su mejor condición.
            </p>
            <Link to="/nosotros" className="btn btn-outline-primary mt-3">Conoce Más</Link>
          </Col>
          <Col md={6} className="text-center mt-4 mt-md-0">
            <img 
              src="https://th.bing.com/th/id/R.52467d510e101f3f7736e6559385cf55?rik=x35B1Xf%2bJ1VnPg&pid=ImgRaw&r=0" 
              alt="Sobre nosotros" 
              className="img-fluid rounded shadow-lg" 
              style={{ maxHeight: '350px', objectFit: 'cover' }}
            />
          </Col>
        </Row>

        {/* Sección de Categorías Destacadas */}
        <section className="categorias-destacadas text-center my-5">
          <h2 className="mb-5 display-6 fw-bold">Explora Nuestras Categorías Principales</h2>
          <Row>
            {categories.map((cat, idx) => (
              <Col lg={3} md={6} className="mb-4" key={idx}>
                <Card className="h-100 p-3 shadow-sm border-0 zoom-on-hover">
                  <Card.Body>
                    {cat.icon}
                    <Card.Title className="fw-bold">{cat.name}</Card.Title>
                    <Card.Text className="text-muted">{cat.description}</Card.Text>
                    <Link to="/productos" className="btn btn-link">Ver {cat.name}</Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* Productos en Oferta */}
        <section className="productos-oferta my-5">
          <h2 className="text-center mb-5 display-6 fw-bold text-danger">🔥 ¡Súper Ofertas Exclusivas! 🔥</h2>
          <Row>
            {highlightedProducts.length > 0 ? (
              highlightedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <Col><p className="text-center alert alert-warning">No hay productos en oferta en este momento.</p></Col>
            )}
          </Row>
          <div className="text-center mt-4">
            <Link to="/ofertas" className="btn btn-outline-danger btn-lg">Ver Todas las Ofertas</Link>
          </div>
        </section>

        {/* Sección de Testimonios */}
        <section className="testimonios my-5 p-5 bg-info bg-opacity-10 rounded shadow-sm">
          <h2 className="text-center mb-5 display-6 fw-bold text-dark">Nuestros Clientes Opinan</h2>
          <Row>
            <Col md={6} className="mb-4">
              <Card className="h-100 shadow border-0 p-3">
                <Card.Body>
                  <blockquote className="blockquote mb-0">
                    <p>"Excelente servicio y productos de primera. Mi auto quedó como nuevo con sus repuestos."</p>
                    <footer className="blockquote-footer">Juan Pérez</footer>
                  </blockquote>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-4">
              <Card className="h-100 shadow border-0 p-3">
                <Card.Body>
                  <blockquote className="blockquote mb-0">
                    <p>"Encontré la funda de asiento perfecta. ¡Muy cómodas y de gran calidad!"</p>
                    <footer className="blockquote-footer">María González</footer>
                  </blockquote>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>
      </Container>
    </Container>
  );
};

export default Home;