import React, { useState, useEffect } from 'react';
import { getCartItems, removeFromCart, checkout } from '../api/cart';
import { Trash2, ShoppingBag, CreditCard } from 'lucide-react';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const data = await getCartItems();
            setCartItems(data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleRemove = async (itemId) => {
        try {
            await removeFromCart(itemId);
            fetchCart();
        } catch (error) {
            alert('Error removing item');
        }
    };

    const handleCheckout = async () => {
        try {
            await checkout();
            alert('Order placed successfully!');
            fetchCart();
        } catch (error) {
            alert('Error during checkout');
        }
    };

    const total = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    if (loading) return <div className="loading">Loading cart...</div>;

    return (
        <div className="cart-page">
            <h1 className="page-title">Your Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <ShoppingBag className="empty-icon" />
                    <p>Your cart is empty</p>
                    <a href="/" className="shop-link">Continue Shopping</a>
                </div>
            ) : (
                <div className="cart-content">
                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'} alt={item.product.name} className="cart-item-img" />
                                <div className="cart-item-info">
                                    <h3>{item.product.name}</h3>
                                    <p className="item-price">${item.product.price} x {item.quantity}</p>
                                </div>
                                <div className="item-actions">
                                    <span className="item-subtotal">${(item.product.price * item.quantity).toFixed(2)}</span>
                                    <button onClick={() => handleRemove(item.id)} className="remove-btn">
                                        <Trash2 className="icon" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>FREE</span>
                        </div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <button onClick={handleCheckout} className="checkout-btn">
                            <CreditCard className="icon-sm" />
                            <span>Checkout Now</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
