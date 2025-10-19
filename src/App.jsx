import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import Cart from './pages/Cart'
import Pizza from './pages/Pizza'
import Profile from './components/Profile'
import NotFound from './pages/NotFound'
import { CartProvider } from './context/CartContext'
import { UserProvider } from './context/UserContext'
import AuthRoute from './components/AuthRoute'

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route
            path='/login'
            element={
              <AuthRoute type="public-only">
                <LoginPage />
              </AuthRoute>
            }
          />
          <Route
            path='/register'
            element={
              <AuthRoute type="public-only">
                <RegisterPage />
              </AuthRoute>
            }
          />
          <Route path='/cart' element={<Cart />} />
          <Route path='/pizzas/:id' element={<Pizza />} />
          <Route
            path='/profile'
            element={
              <AuthRoute type="protected">
                <Profile />
              </AuthRoute>
            }
          />
          <Route path='/404' element={<NotFound />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
        <Footer />
      </CartProvider>
    </UserProvider>
  )
}

export default App