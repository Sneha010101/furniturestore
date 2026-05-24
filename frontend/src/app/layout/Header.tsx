import { useEffect, useState } from 'react';
import { Menu, X, Search, Instagram, Facebook, Twitter, Youtube, ShoppingBag, User } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      const cart = localStorage.getItem('cart');
      const items = cart ? JSON.parse(cart) : [];
      setCartCount(items.reduce((sum: number, item: any) => sum + item.quantity, 0));
    }
    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    // Listen for custom event in this tab
    window.addEventListener('cart-updated', updateCartCount);
    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cart-updated', updateCartCount);
    };
  }, []);

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="hidden md:flex items-center justify-between px-8 py-8">
        <div className="flex items-center space-x-8">
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `text-gray-800 hover:text-gray-600 font-medium transition-colors px-3 py-1 rounded-md${isActive ? ' bg-gray-100 font-bold text-black shadow-sm' : ''}`
            }
          >
            Shop By Category
          </NavLink>
          <NavLink
            to="/new-arrivals"
            className={({ isActive }) =>
              `text-gray-800 hover:text-gray-600 font-medium transition-colors px-3 py-1 rounded-md${isActive ? ' bg-gray-100 font-bold text-black shadow-sm' : ''}`
            }
          >
            New Arrivals
          </NavLink>
          <NavLink
            to="/collections"
            className={({ isActive }) =>
              `text-gray-800 hover:text-gray-600 font-medium transition-colors px-3 py-1 rounded-md${isActive ? ' bg-gray-100 font-bold text-black shadow-sm' : ''}`
            }
          >
            Collections
          </NavLink>
          <NavLink to="/smartSuggest" className="text-gray-800 hover:text-gray-600 font-medium transition-colors">
            Smart Suggestions
          </NavLink>
        </div>

        {/* Center Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
        <NavLink to="/">
          <img width="59" height="40" src="https://supb.in/wp-content/uploads/2021/07/site-logo-1.svg" className="custom-logo" alt="supb" decoding="async"/>
          </NavLink>
        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-6">
          <button className="text-gray-800 hover:text-gray-600 transition-colors">
            <Instagram className="w-5 h-5" />
          </button>
          <button className="text-gray-800 hover:text-gray-600 transition-colors">
            <Facebook className="w-5 h-5" />
          </button>
          <button className="text-gray-800 hover:text-gray-600 transition-colors">
            <Twitter className="w-5 h-5" />
          </button>
          <button className="text-gray-800 hover:text-gray-600 transition-colors">
            <Youtube className="w-5 h-5" />
          </button>
          <button className="relative text-gray-800 hover:text-gray-600 transition-colors">
            <Link to="/cart">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
          </button>
          {/* Only show one user icon: if logged in, go to profile, else go to login */}
          {localStorage.getItem('isLoggedIn') === 'true' ? (
            <NavLink
              to="/loginPage"
              className="text-gray-800 hover:text-gray-600 transition-colors"
            >
              <User className="w-5 h-5" />
            </NavLink>
          ) : (
            <NavLink
              to="/loginPage"
              className="text-gray-800 hover:text-gray-600 transition-colors"
            >
              <User className="w-5 h-5" />
            </NavLink>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center justify-between px-4 py-4">
        {/* Hamburger Menu */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-gray-800 hover:text-gray-600 transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Search Icon */}
        <button className="text-gray-800 hover:text-gray-600 transition-colors">
          <Search className="w-5 h-5" />
        </button>

        {/* Center Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <div className="text-3xl font-serif tracking-wider">CK</div>
        </div>

        {/* Shopping Bag */}
        <button className="relative text-gray-800 hover:text-gray-600 transition-colors">
          <Link to="/cart">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </Link>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-4">
            <NavLink
              to="/shop"
              className={({ isActive }) =>
                `block w-full text-left py-3 text-gray-800 hover:text-gray-600 font-medium transition-colors rounded-md${isActive ? ' bg-gray-100 font-bold text-black shadow-sm' : ''}`
              }
            >
              Shop By Category
            </NavLink>
            <NavLink
              to="/new-arrivals"
              className={({ isActive }) =>
                `block w-full text-left py-3 text-gray-800 hover:text-gray-600 font-medium transition-colors rounded-md${isActive ? ' bg-gray-100 font-bold text-black shadow-sm' : ''}`
              }
            >
              New Arrivals
            </NavLink>
            <NavLink
              to="/collections"
              className={({ isActive }) =>
                `block w-full text-left py-3 text-gray-800 hover:text-gray-600 font-medium transition-colors rounded-md${isActive ? ' bg-gray-100 font-bold text-black shadow-sm' : ''}`
              }
            >
              Collections
            </NavLink>
            <div className="flex items-center space-x-6 py-3 border-t border-gray-200">
              <button className="text-gray-800 hover:text-gray-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="text-gray-800 hover:text-gray-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="text-gray-800 hover:text-gray-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="text-gray-800 hover:text-gray-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </button>
              {/* Only show one user icon: if logged in, go to profile, else go to login */}
              {localStorage.getItem('isLoggedIn') === 'true' ? (
                <NavLink
                  to="/loginPage"
                  className="text-gray-800 hover:text-gray-600 transition-colors"
                >
                  <User className="w-5 h-5" />
                </NavLink>
              ) : (
                <NavLink
                  to="/loginPage"
                  className="text-gray-800 hover:text-gray-600 transition-colors"
                >
                  <User className="w-5 h-5" />
                </NavLink>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}