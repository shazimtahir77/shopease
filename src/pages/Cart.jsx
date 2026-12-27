
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

function Cart() {
  const {
    cart,
    removeFromCart,
    cartCount,
    totalPrice
  } = useContext(CartContext)

  return (
    <section className="products">
      <h2>Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <h3>Your cart is empty!</h3>
          <p>Add some products to get started.</p>
        </div>
      ) : (
        <div className="cart-container">

          {cart.map(item => (
            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.title}
                className="cart-image"
              />

              <div className="cart-details">
                <h3>{item.title}</h3>
                <p>Price: ${item.price.toFixed(2)}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>

            </div>
          ))}

          <div className="cart-total">
            <h3>Total Items: {cartCount}</h3>
            <h2>Total Price: ${totalPrice.toFixed(2)}</h2>
          </div>

        </div>
      )}
    </section>
  )
}

export default Cart
