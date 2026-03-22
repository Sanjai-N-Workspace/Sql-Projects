import { Link } from 'react-router-dom'

function Header({ cartCount }) {
  return (
    <header className="bg-white shadow-md">
      <div className="zomato-container">
        <nav className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-red-500">Zomato</div>
          </Link>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-6">
              <Link to="/" className="text-gray-700 hover:text-red-500 font-medium">
                Home
              </Link>
              <a href="#restaurants" className="text-gray-700 hover:text-red-500 font-medium">
                Restaurants
              </a>
              <a href="#about" className="text-gray-700 hover:text-red-500 font-medium">
                About
              </a>
            </div>

            <Link 
              to="/cart" 
              className="relative bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
