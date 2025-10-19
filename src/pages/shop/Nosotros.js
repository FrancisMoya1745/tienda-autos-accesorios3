import React from 'react';
import { Container, Image } from 'react-bootstrap';

const Nosotros = () => {
  return (
    <Container className="my-5">
      <h1>Nosotros</h1>
      <p className="lead">
        Somos una empresa con más de 10 años en el mercado automotriz, especializada en repuestos y accesorios de calidad.
      </p>
      <Image 
        src="https://www.shutterstock.com/image-vector/auto-tuning-logo-vector-template-600nw-1970973041.jpg" 
        alt="Nuestra tienda" 
        fluid 
        className="rounded shadow-sm mt-3"
      />
    </Container>
  );
};

export default Nosotros;