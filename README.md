# pizzeria-hito7

El siguiente proyecto corresponde al hito 7 del módulo de React. Para poder ver el resultado debes correr el backend/API en `http://localhost:5000/api/pizzas`.

## 🚀 Características

- Visualización de menú de pizzas con imágenes, ingredientes y precios.
- Página de detalle para cada pizza usando useParams para IDs dinámicos.
- Carrito de compras con suma automática de productos y cantidades.
- Nuevo: Sistema de autenticación simulada con UserContext.
- Nuevo: Rutas protegidas para perfil de usuario.
- Nuevo: Protección de rutas públicas (login/register) para usuarios autentificados.
- Context API para manejo global del carrito y autenticación.
- Navbar con total actualizado en tiempo real y estado de autenticación.
- Consumo de API REST para obtener los datos de las pizzas.

## 📁 Estructura del Proyecto

src/
  components/
    CardPizza.jsx
    Footer.jsx
    Navbar.jsx
    Profile.jsx
    AuthRoute.jsx          # Nuevo: Componente para rutas protegidas
  context/
    CartContext.jsx
    UserContext.jsx        # Nuevo: Context para autenticación
  pages/
    Home.jsx
    Cart.jsx
    Pizza.jsx
    LoginPage.jsx
    RegisterPage.jsx
    NotFound.jsx
  utils/
    format.js
  App.jsx

## Tecnologías utilizadas

- React
- React Router DOM
- Bootstrap
- Context API
- Fetch API

## Sistema de Rutas

- Públicas: Home, Cart, Pizza details
- Protegidas: Profile (requiere autentificación)
- Públicas exclusivas: Login, Register (requiere autentificación)

## 👨‍💻 Autor

Hecho con :heart: por José Catalán Solis.


