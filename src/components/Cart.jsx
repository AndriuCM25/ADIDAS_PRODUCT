import '../styles/Cart.css'

const Cart = ({ 
  cart, 
  removeFromCart, 
  updateQuantity, 
  getTotalPrice, 
  setShowCart, 
  onCheckout,
  user,
  onShowAuth 
}) => {
  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }
    
    // Verificar si el usuario está autenticado
    if (!user) {
      setShowCart(false); // Cerrar el carrito
      onShowAuth(); // Mostrar modal de autenticación
      return;
    }
    
    onCheckout(); // Proceder al checkout si está autenticado
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  }

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Carrito de Compras</h2>
          <button className="close-cart" onClick={() => setShowCart(false)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.4 5.2 16.4H17M17 13V16.4M9 19C9 19.6 8.6 20 8 20C7.4 20 7 19.6 7 19C7 18.4 7.4 18 8 18C8.6 18 9 18.4 9 19ZM17 19C17 19.6 16.6 20 16 20C15.4 20 15 19.6 15 19C15 18.4 15.4 18 16 18C16.6 18 17 18.4 17 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3>Tu carrito está vacío</h3>
              <p>Agrega algunos productos increíbles</p>
              <button className="continue-shopping" onClick={handleContinueShopping}>
                Continuar Comprando
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p className="cart-item-category">{item.category}</p>
                      <p className="cart-item-price">S/{item.price}</p>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                          <path d="M8 6V4C8 3.4 8.4 3 9 3H15C15.6 3 16 3.4 16 4V6M19 6V20C19 20.6 18.6 21 18 21H6C5.4 21 5 20.6 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                {/* Mensaje de autenticación requerida */}
                {!user && (
                  <div className="auth-required-message">
                    <div className="auth-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M12 15C14.2091 15 16 13.2091 16 11C16 8.79086 14.2091 7 12 7C9.79086 7 8 8.79086 8 11C8 13.2091 9.79086 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
                        <path d="M6 21V19C6 17.9391 6.42143 16.9217 7.17157 16.1716C7.92172 15.4214 8.93913 15 10 15H14C15.0609 15 16.0783 15.4214 16.8284 16.1716C17.5786 16.9217 18 17.9391 18 19V21" stroke="currentColor" strokeWidth="2"/>
                      </svg>
                    </div>
                    <p><strong>Inicia sesión</strong> para completar tu compra</p>
                  </div>
                )}

                <div className="cart-total">
                  <span>Total:</span>
                  <span>S/{getTotalPrice().toFixed(2)}</span>
                </div>
                
                <div className="cart-actions">
                  <button className="continue-shopping" onClick={handleContinueShopping}>
                    Seguir Comprando
                  </button>
                  <button 
                    className={`checkout-btn ${!user ? 'checkout-disabled' : ''}`}
                    onClick={handleCheckoutClick}
                    title={!user ? "Inicia sesión para proceder al pago" : "Proceder al pago"}
                  >
                    {!user ? 'Iniciar Sesión para Pagar' : 'Proceder al Pago'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cart