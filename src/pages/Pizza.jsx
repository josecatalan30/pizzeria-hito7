import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { clp } from '../utils/format';

export default function Pizza() {
  const { id } = useParams();
  const { add } = useCart();
  const [pizza, setPizza] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setError('No se proporcionó ID de pizza');
      setLoading(false);
      return;
    }

    fetch(`http://localhost:5000/api/pizzas/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('No se pudo obtener la pizza');
        return res.json();
      })
      .then(data => {
        setPizza(data);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
        setPizza(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (pizza) {
      add(pizza.id);
      alert(`¡${pizza.name} agregada al carrito!`);
    }
  };

  if (loading) {
    return <div className="container py-5 text-center">Cargando pizza...</div>;
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center">
          Error: {error}
        </div>
        <div className="text-center">
          <a href="/" className="btn btn-primary">Volver al Inicio</a>
        </div>
      </div>
    );
  }

  if (!pizza) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning text-center">
          Pizza no encontrada
        </div>
        <div className="text-center">
          <a href="/" className="btn btn-primary">Volver al Inicio</a>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row align-items-center">
        <div className="col-md-5">
          <img
            src={pizza.img}
            alt={pizza.name}
            className="img-fluid rounded shadow"
            style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
          />
        </div>
        <div className="col-md-7">
          <h1 className="mb-3">{pizza.name}</h1>
          {pizza.desc && <p className="text-muted fs-5">{pizza.desc}</p>}

          <h4 className="mt-4">Ingredientes:</h4>
          <ul className="list-group mb-4">
            {pizza.ingredients.map((ing, idx) => (
              <li key={idx} className="list-group-item">{ing}</li>
            ))}
          </ul>

          <h3 className="text-success mb-4">Precio: ${clp(pizza.price)}</h3>

          <div className="d-flex gap-3">
            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
              Añadir al Carrito
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              Volver al Menú
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}