
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import { useContext } from 'react'
import { CartContext } from './context/CartContext'
import './App.css'

function App() {
  const { cartCount } = useContext(CartContext)

  return (
    <BrowserRouter>

      <div className="app">

        {/* Navigation Bar */}
        <nav className="navbar">
          <h1>ShopEase</h1>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart 🛒 ({cartCount})</Link>
          </div>
        </nav>

        {/* Page Navigation */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <p>© 2026 ShopEase. All Rights Reserved.</p>
        </footer>

      </div>

    </BrowserRouter>
  )
}

export default App
