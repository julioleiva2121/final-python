import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetailPage.css';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const fetchedProduct = await productService.getProductById(productId);
      setProduct(fetchedProduct);
      if (fetchedProduct) {
        setSelectedSize(fetchedProduct.sizes ? fetchedProduct.sizes[0] : 'S');
        setSelectedColor(fetchedProduct.colors ? fetchedProduct.colors[0] : 'Default');
      }
      setLoading(false);
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return <div>Cargando producto...</div>;
  }

  if (!product) {
    return <div>Producto no encontrado.</div>;
  }
  
  // Define default options if not specified in product data
  const availableSizes = product.sizes || ['S', 'M', 'L', 'XL'];
  const availableColors = product.colors || ['Negro', 'Blanco', 'Gris'];

  return (
    <div className="product-detail-page">
      <div className="product-gallery">
        <img src={product.image} alt={product.name} className="main-image" />
      </div>
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p className="product-description">{product.description}</p>
        
        <div className="selectors">
          <div className="selector-group">
            <label>Talla:</label>
            <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
              {availableSizes.map(size => <option key={size} value={size}>{size}</option>)}
            </select>
          </div>
          <div className="selector-group">
            <label>Color:</label>
            <select value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
              {availableColors.map(color => <option key={color} value={color}>{color}</option>)}
            </select>
          </div>
        </div>
        
        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>Añadir al carrito</button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
