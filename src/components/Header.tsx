import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartItems } = useCart();
  const { user } = useAuth();

  const categories = [
    { name: 'Living Room', slug: 'living-room' },
    { name: 'Bedroom', slug: 'bedroom' },
    { name: 'Office', slug: 'office' },
    { name: 'Outdoor', slug: 'outdoor' },
  ];

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-amber-600 text-white text-sm py-2">
        <div className="container mx-auto px-4 text-center">
          <p>Free delivery within Harare for orders over $200 | Call: +263 771 629 805</p>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">RB</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">R.B Furniture</h1>
              <p className="text-xs text-gray-500">Premium Quality</p>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search furniture..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-600 transition-colors">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Link 
              to="/login" 
              className="hidden md:flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors"
            >
              <User size={20} />
              <span className="text-sm">{user ? user.name : 'Account'}</span>
            </Link>

            <Link 
              to="/cart" 
              className="relative flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors"
            >
              <ShoppingCart size={20} />
              <span className="hidden md:inline text-sm">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:block border-t border-gray-200 py-4">
          <ul className="flex items-center space-x-8">
            <li>
              <Link to="/" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                Home
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link 
                  to={`/products/${category.slug}`}
                  className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/products" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
                All Products
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            {/* Mobile Search */}
            <div className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search furniture..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>

            {/* Mobile Navigation */}
            <nav>
              <ul className="space-y-3">
                <li>
                  <Link 
                    to="/" 
                    className="block text-gray-700 hover:text-amber-600 transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>
                </li>
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link 
                      to={`/products/${category.slug}`}
                      className="block text-gray-700 hover:text-amber-600 transition-colors font-medium"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link 
                    to="/products" 
                    className="block text-gray-700 hover:text-amber-600 transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    All Products
                  </Link>
                </li>
                <li className="pt-2 border-t border-gray-200">
                  <Link 
                    to="/login" 
                    className="flex items-center space-x-2 text-gray-700 hover:text-amber-600 transition-colors font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User size={20} />
                    <span>{user ? user.name : 'Account'}</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;