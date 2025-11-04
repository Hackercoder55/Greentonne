import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // 1. Import the context

const Navbar = () => {
  // 2. Get the user state and logout function from the context
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Call the logout function from the context
    navigate('/'); // Redirect to the homepage after logout
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-green-700">GreenTonne</Link>
        
        {/* 3. Conditional Rendering Logic */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="text-gray-700 hover:text-green-700">Home</Link>
          <Link to="/marketplace" className="text-gray-700 hover:text-green-700">Marketplace</Link>

          {/* If a user is logged in, show dashboard and logout links */}
          {user ? (
            <>
              {user.role === 'buyer' && (
                <Link to="/dashboard/buyer" className="text-gray-700 font-bold hover:text-green-700">Buyer Dashboard</Link>
              )}
              {user.role === 'owner' && (
                <Link to="/dashboard/owner" className="text-gray-700 font-bold hover:text-green-700">Owner Dashboard</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/dashboard/admin" className="text-red-600 font-bold hover:text-red-700">Admin Dashboard</Link>
              )}
              <span className="text-gray-500">Welcome, {user.name}!</span>
              <button onClick={handleLogout} className="bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300">
                Logout
              </button>
            </>
          ) : (
            /* If no user is logged in (guest), show login and register links */
            <>
              <Link to="/login" className="text-gray-700 hover:text-green-700">Login</Link>
              <Link to="/register" className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

