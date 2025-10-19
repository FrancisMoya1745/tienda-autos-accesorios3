import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Container, Table, Button, Form, Modal, Badge, Alert } from 'react-bootstrap';

const ProductManagement = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null); 
  const [form, setForm] = useState({ name: '', price: 0, description: '', category: '', isOffer: false, stock: 0, img: '' });

  const handleShow = (product = null) => {
    setCurrentProduct(product);
    setForm(product ? product : { 
        name: '', 
        price: 0, 
        description: '', 
        category: '', 
        isOffer: false, 
        stock: 0,
        img: 'https://via.placeholder.com/400x200' 
    });
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? parseInt(value) : value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentProduct) {
      updateProduct(form); // U (Update)
    } else {
      addProduct(form);    // C (Create)
    }
    handleClose();
  };

  return (
    <Container className="my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>🛠️ Gestión de Productos (CRUD)</h1>
        <Button variant="success" onClick={() => handleShow()}>
          + Nuevo Producto
        </Button>
      </div>
      
      {products.length === 0 && <Alert variant="info" className="text-center">No hay productos en el catálogo.</Alert>}

      <Table striped bordered hover responsive className="shadow-sm">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Oferta</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>${product.price.toLocaleString('es-CL')}</td>
              <td>
                <Badge bg={product.stock < 5 ? 'danger' : 'success'}>
                    {product.stock}
                </Badge>
              </td>
              <td>{product.isOffer ? 'Sí' : 'No'}</td>
              <td>
                <Button variant="warning" size="sm" className="me-2" onClick={() => handleShow(product)}>Editar</Button>
                <Button variant="danger" size="sm" onClick={() => deleteProduct(product.id)}>Eliminar</Button> {/* D (Delete) */}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal de Creación/Edición */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{currentProduct ? 'Editar Producto' : 'Crear Nuevo Producto'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control type="text" name="name" value={form.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Precio</Form.Label>
              <Form.Control type="number" name="price" value={form.price} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Stock</Form.Label>
              <Form.Control type="number" name="stock" value={form.stock} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Descripción</Form.Label>
              <Form.Control as="textarea" name="description" value={form.description} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Categoría</Form.Label>
              <Form.Control type="text" name="category" value={form.category} onChange={handleChange} required />
            </Form.Group>
             <Form.Group className="mb-3">
              <Form.Label>URL de Imagen</Form.Label>
              <Form.Control type="text" name="img" value={form.img} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Producto en Oferta"
                name="isOffer"
                checked={form.isOffer}
                onChange={handleChange}
              />
            </Form.Group>
            <Button variant="primary" type="submit">
              {currentProduct ? 'Guardar Cambios' : 'Crear Producto'}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ProductManagement;