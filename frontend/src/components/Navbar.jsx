import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, LogOut, User, Package } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" className="logo-link">
                    <Package className="icon" />
                    <span>EcoStore</span>
                </Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-item">Products</Link>
                {user && (
                    <Link to="/orders" className="nav-item">My Orders</Link>
                )}
                {user && user.roles.includes('ROLE_ADMIN') && (
                    <Link to="/admin" className="nav-item">Admin</Link>
                )}
                {user ? (
                    <>
                        <Link to="/cart" className="nav-item cart-link">
                            <ShoppingCart className="icon" />
                            <span>Cart</span>
                        </Link>
                        <div className="user-info">
                            <User className="icon" />
                            <span>{user.username}</span>
                        </div>
                        <button onClick={handleLogout} className="logout-btn">
                            <LogOut className="icon" />
                            <span>Logout</span>
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-item">Login</Link>
                        <Link to="/register" className="nav-item register-btn">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
