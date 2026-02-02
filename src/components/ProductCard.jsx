import '../styles/ProductCard.css'

const ProductCard = ({ product, addToCart, viewProductDetail, user, onShowAuth }) => {
  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product)
  }

  const handleLoginRequired = (e) => {
    e.stopPropagation()
    onShowAuth()
  }

  const handleViewDetail = () => {
    viewProductDetail(product)
  }

  return (
    <div className="product-card" onClick={handleViewDetail}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {product.badge && <div className="product-badge">{product.badge}</div>}
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-price">S/{product.price}</p>
        
        {/* Botón normal cuando el usuario ESTÁ autenticado */}
        {user ? (
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            title="Agregar al carrito"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.4 5.2 16.4H17M17 13V16.4M9 19C9 19.6 8.6 20 8 20C7.4 20 7 19.6 7 19C7 18.4 7.4 18 8 18C8.6 18 9 18.4 9 19ZM17 19C17 19.6 16.6 20 16 20C15.4 20 15 19.6 15 19C15 18.4 15.4 18 16 18C16.6 18 17 18.4 17 19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Agregar al Carrito
          </button>
        ) : (
          /* Botón de login cuando el usuario NO está autenticado */
          <button 
            className="login-required-btn"
            onClick={handleLoginRequired}
            title="Inicia sesión para comprar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 15C14.2091 15 16 13.2091 16 11C16 8.79086 14.2091 7 12 7C9.79086 7 8 8.79086 8 11C8 13.2091 9.79086 15 12 15Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M6 21V19C6 17.9391 6.42143 16.9217 7.17157 16.1716C7.92172 15.4214 8.93913 15 10 15H14C15.0609 15 16.0783 15.4214 16.8284 16.1716C17.5786 16.9217 18 17.9391 18 19V21" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Iniciar Sesión para Comprar
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductCard