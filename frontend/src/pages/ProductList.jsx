import React, { useState, useEffect } from 'react';
import { getAllProducts } from '../api/products';
import { addToCart } from '../api/cart';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Plus } from 'lucide-react';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getAllProducts();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = async (productId) => {
        if (!user) {
            alert('Please login to add items to cart');
            return;
        }
        try {
            await addToCart(productId, 1);
            alert('Product added to cart!');
        } catch (error) {
            alert('Error adding to cart');
        }
    };

    if (loading) return <div className="loading">Loading products...</div>;

    return (
        <div className="product-page">
            <h1 className="page-title">Featured Products</h1>
            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <img
                            src={product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'}
                            alt={product.name}
                            className="product-img"
                        />
                        <div className="product-info">
                            <span className="category-badge">{product.category?.name}</span>
                            <h3 className="product-title">{product.name}</h3>
                            <p className="product-desc">{product.description}</p>
                            <div className="product-footer">
                                <span className="product-price">${product.price}</span>
                                <button
                                    onClick={() => handleAddToCart(product.id)}
                                    className="add-to-cart-btn"
                                >
                                    <Plus className="icon-sm" />
                                    <span>Add to Cart</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
