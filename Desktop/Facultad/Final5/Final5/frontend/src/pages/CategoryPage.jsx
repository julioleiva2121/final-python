import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import '../styles/CategoryPage.css';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const categoryProducts = await productService.getProductsByCategory(categoryName);
      setProducts(categoryProducts);
      setLoading(false);
    };

    fetchProducts();
  }, [categoryName]);

  const title = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  return (
    <div className="category-page">
      <h1>{title}</h1>
      <p>Descubre nuestra selección de productos para {title.toLowerCase()}.</p>
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <div className="product-grid">
          {products.length > 0 ? (
            products.map(product => <ProductCard key={product.id_key} product={product} />)
          ) : (
            <p>No se encontraron productos en esta categoría.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
