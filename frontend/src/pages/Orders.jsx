import React, { useState, useEffect } from 'react';
import { getUserOrders } from '../api/orders';
import { Package, Calendar, DollarSign, ChevronDown, ChevronUp } from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getUserOrders();
                setOrders(data);
            } catch (error) {
                console.error('Error fetching orders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const toggleOrder = (orderId) => {
        setExpandedOrder(expandedOrder === orderId ? null : orderId);
    };

    if (loading) return <div className="loading">Loading orders...</div>;

    return (
        <div className="orders-page">
            <h1 className="page-title">My Order History</h1>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <Package className="empty-icon" />
                    <p>You haven't placed any orders yet.</p>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div key={order.id} className="order-card">
                            <div className="order-header" onClick={() => toggleOrder(order.id)}>
                                <div className="order-meta">
                                    <div className="meta-item">
                                        <span className="label">Order ID</span>
                                        <span className="value">#{order.id}</span>
                                    </div>
                                    <div className="meta-item">
                                        <Calendar className="icon-xs" />
                                        <span className="value">{new Date(order.orderDate).toLocaleDateString()}</span>
                                    </div>
                                    <div className="meta-item">
                                        <DollarSign className="icon-xs" />
                                        <span className="value total">${order.totalAmount.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="order-actions">
                                    {expandedOrder === order.id ? <ChevronUp /> : <ChevronDown />}
                                </div>
                            </div>

                            {expandedOrder === order.id && (
                                <div className="order-details">
                                    <h4>Items</h4>
                                    <div className="order-items">
                                        {order.items.map((item) => (
                                            <div key={item.id} className="order-item">
                                                <div className="item-info">
                                                    <span className="item-name">{item.product.name}</span>
                                                    <span className="item-qty">x {item.quantity}</span>
                                                </div>
                                                <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
