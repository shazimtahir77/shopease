
import { useEffect, useState, useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const { addToCart } = useContext(CartContext)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          'https://dummyjson.com/products?limit=100'
        )

        if (!response.ok) {
          throw new Error('Unable to fetch products')
        }

        const result = await response.json()

        const data = result.products.map(product => ({
          id: product.id,
          title: product.title,
          price: product.price,
          description: product.description,
          category: product.category,
          image: product.thumbnail,
          rating: product.rating
        }))

        setProducts(data)

      } catch (err) {
        console.error('Products API Error:', err)
        setError('Unable to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const categories = [
    'All',
    ...new Set(products.map(product => product.category))
  ]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (loading) {
    return <h2 className="message">Loading products...</h2>
  }

  if (error) {
    return <h2 className="error-message">{error}</h2>
  }

  return (
    <section className="products">
      <h2>Our Products</h2>

      <div className="filter-container">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <p className="result-count">
        Showing {filteredProducts.length} products
      </p>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.title}
              className="product-image"
            />

            <h3>{product.title}</h3>
            <p>{product.category}</p>
            <h4>${product.price}</h4>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <h3 className="no-products">No products found!</h3>
      )}
    </section>
  )
}

export default Products
