import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Optional: Replace with real auth state from context/store
  const isLoggedIn = !!localStorage.getItem('token'); // Example condition
  const isAdmin = localStorage.getItem('role') === 'admin'; // Example condition

  // Route-specific navigation rules
  const routes = {
    '/': ['Logout'],
    '/login': ['Signup'],
    '/signup': ['Login'],
    '/admin': ['Tickets', 'Logout'],
    // '/tickets': ['Admin', 'Logout'],
    // '/ticket': ['Tickets', 'Admin', 'Logout'],
  };

  const navItems = routes[location.pathname] || [];

  const handleClick = (label) => {
    switch (label.toLowerCase()) {
      case 'login':
        navigate('/login');
        break;
      case 'signup':
        navigate('/signup');
        break;
      case 'admin':
        navigate('/admin');
        break;
    //   case 'ticket':
    //     navigate('/ticket');
    //     break;
      case 'tickets':
        navigate('/tickets');
        break;
      case 'logout':
        // Add real logout logic here
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
        break;
      default:
        break;
    }
  };

  return (
    <div className="navbar bg-base-100 shadow-md">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">AI Agent Dashboard</a>
      </div>
      <div className="flex-none gap-2">
        {navItems.map((item) => (
          <button
            key={item}
            className="btn btn-sm btn-outline mx-2"
            onClick={() => handleClick(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
