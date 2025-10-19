import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { useData } from '../../context/DataContext';

const Header = () => {
  const { getTotalCartItems, user, setUser } = useData();
  const cartItemCount = getTotalCartItems();

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">
          🚗 Autos & Accesorios
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">Inicio</Nav.Link>
            <Nav.Link as={NavLink} to="/productos">Productos</Nav.Link>
            <Nav.Link as={NavLink} to="/blogs">Blog</Nav.Link>
            <Nav.Link as={NavLink} to="/nosotros">Nosotros</Nav.Link>
            <Nav.Link as={NavLink} to="/contacto">Contacto</Nav.Link>
            <Nav.Link as={NavLink} to="/ofertas">Ofertas</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/carrito">
              🛒 Carrito <Badge bg="danger">{cartItemCount}</Badge>
            </Nav.Link>
            {user ? (
              <>
                {user.role === 'admin' && (
                   <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
                )}
                <Nav.Link onClick={handleLogout}>Cerrar Sesión ({user.name})</Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login">Login</Nav.Link>
                <Nav.Link as={NavLink} to="/registro">Registro</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;