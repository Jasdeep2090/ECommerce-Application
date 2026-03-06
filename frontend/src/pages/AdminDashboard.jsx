import React, { useState, useEffect } from 'react';
import { getAllProducts, createProduct, deleteProduct, getCategories, createCategory, deleteCategory } from '../api/products';
import { getAllOrders } from '../api/orders';
import { Trash2, Plus, LayoutDashboard, Tags, ShoppingCart, User as UserIcon } from 'lucide-react';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('products');
    const [newCategoryName, setNewCategoryName] = useState('');
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        category: { id: '' }
    });

    const fetchData = async () => {
        try {
            const [prodData, catData, orderData] = await Promise.all([
                getAllProducts(),
                getCategories(),
                getAllOrders()
            ]);
            setProducts(prodData);
            setCategories(catData);
            setOrders(orderData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        try {
            await createProduct(newProduct);
            alert('Product created successfully!');
            setNewProduct({ name: '', description: '', price: '', imageUrl: '', category: { id: '' } });
            fetchData();
        } catch (error) {
            alert('Error creating product');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                fetchData();
            } catch (error) {
                alert('Error deleting product');
            }
        }
    };

    const handleCreateCategory = async (e) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;
        try {
            await createCategory({ name: newCategoryName });
            setNewCategoryName('');
            fetchData();
        } catch (error) {
            alert('Error creating category');
        }
    };

    const handleDeleteCategory = async (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                await deleteCategory(id);
                fetchData();
            } catch (error) {
                alert('Error deleting category');
            }
        }
    };

    if (loading) return <div className="loading">Loading dashboard...</div>;

    return (
        <div className="admin-dashboard">
            <div className="dashboard-header">
                <LayoutDashboard className="icon-lg" />
                <h1>Admin Dashboard</h1>
            </div>

            <div className="admin-tabs">
                <button
                    className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
                    onClick={() => setActiveTab('products')}
                >
                    Products & Categories
                </button>
                <button
                    className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
                    onClick={() => setActiveTab('orders')}
                >
                    Customer Orders
                </button>
            </div>

            {activeTab === 'products' ? (
                <div className="dashboard-grid">
                    <section className="product-form-section">
                        <h2>Add New Product</h2>
                        <form onSubmit={handleCreateProduct} className="admin-form">
                            <div className="form-group">
                                <label>Product Name</label>
                                <input
                                    type="text"
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Price</label>
                                    <input
                                        type="number"
                                        value={newProduct.price}
                                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Category</label>
                                    <select
                                        value={newProduct.category.id}
                                        onChange={(e) => setNewProduct({ ...newProduct, category: { id: e.target.value } })}
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Image URL</label>
                                <input
                                    type="text"
                                    value={newProduct.imageUrl}
                                    onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                                    placeholder="https://images.unsplash.com/..."
                                />
                            </div>
                            <button type="submit" className="submit-btn full-width">
                                <Plus className="icon-sm" />
                                <span>Create Product</span>
                            </button>
                        </form>
                    </section>

                    <section className="product-list-section">
                        <h2>Existing Products</h2>
                        <div className="admin-product-list">
                            {products.map(product => (
                                <div key={product.id} className="admin-product-item">
                                    <div className="item-details">
                                        <span className="item-name">{product.name}</span>
                                        <span className="item-meta">${product.price} | {product.category?.name}</span>
                                    </div>
                                    <button onClick={() => handleDelete(product.id)} className="delete-btn">
                                        <Trash2 className="icon" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="category-section">
                        <div className="section-header">
                            <Tags className="icon-sm" />
                            <h2>Manage Categories</h2>
                        </div>

                        <form onSubmit={handleCreateCategory} className="admin-form inline-form">
                            <input
                                type="text"
                                placeholder="New Category Name"
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                required
                            />
                            <button type="submit" className="submit-btn">
                                <Plus className="icon-sm" />
                                <span>Add</span>
                            </button>
                        </form>

                        <div className="admin-category-list">
                            {categories.map(cat => (
                                <div key={cat.id} className="admin-category-item">
                                    <span>{cat.name}</span>
                                    <button onClick={() => handleDeleteCategory(cat.id)} className="delete-btn small">
                                        <Trash2 className="icon-xs" />
                                    </button>
                                </div>
                            ))}
                            {categories.length === 0 && <p className="empty-msg">No categories yet.</p>}
                        </div>
                    </section>
                </div>
            ) : (
                <div className="admin-orders-section">
                    <h2>Recent Orders</h2>
                    <div className="admin-orders-list">
                        {orders.length === 0 ? (
                            <p className="empty-msg">No orders placed yet.</p>
                        ) : (
                            orders.map(order => (
                                <div key={order.id} className="admin-order-card">
                                    <div className="admin-order-header">
                                        <div className="order-main-info">
                                            <span className="order-id">Order #{order.id}</span>
                                            <span className="order-date">{new Date(order.orderDate).toLocaleString()}</span>
                                        </div>
                                        <div className="order-user">
                                            <UserIcon className="icon-xs" />
                                            <span>{order.user.username} (ID: {order.user.id})</span>
                                        </div>
                                        <div className="order-total">
                                            Total: ${order.totalAmount.toFixed(2)}
                                        </div>
                                    </div>
                                    <div className="admin-order-items">
                                        {order.items.map(item => (
                                            <div key={item.id} className="admin-order-item">
                                                <span>{item.product.name} x {item.quantity}</span>
                                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
