import { Link } from 'react-router-dom'

function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryCharge = 50
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + deliveryCharge + tax

  if (cartItems.length === 0) {
    return (
      <div className="zomato-container py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart</h1>
          <p className="text-gray-600 text-lg mb-8">
            Your cart is empty. Start adding some delicious food!
          </p>
          <Link 
            to="/"
            className="bg-red-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-600 transition inline-block"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="zomato-container py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {cartItems.map(item => (
              <div 
                key={item.id}
                className="flex justify-between items-center p-6 border-b last:border-b-0"
              >
                <div className="flex-grow">
                  <h3 className="font-medium text-gray-800 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Rs {item.price} each
                  </p>
                </div>

                <div className="flex items-center gap-3 ml-4">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="bg-gray-200 text-gray-800 px-3 py-1 rounded font-medium hover:bg-gray-300 transition"
                  >
                    -
                  </button>

                  <span className="w-8 text-center font-medium">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="bg-gray-200 text-gray-800 px-3 py-1 rounded font-medium hover:bg-gray-300 transition"
                  >
                    +
                  </button>

                  <div className="w-20 text-right font-medium text-gray-800">
                    Rs {item.price * item.quantity}
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-2 text-red-500 hover:text-red-700 font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <Link 
            to="/"
            className="text-red-500 hover:text-red-600 font-medium mt-4 inline-block"
          >
            Continue Shopping
          </Link>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 mb-4 border-b pb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs {subtotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span>Rs {deliveryCharge}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Tax (5%)</span>
                <span>Rs {tax}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-800 mb-6">
              <span>Total</span>
              <span>Rs {total}</span>
            </div>

            <button className="w-full bg-red-500 text-white py-3 rounded-lg font-bold hover:bg-red-600 transition">
              Proceed to Checkout
            </button>

            <p className="text-xs text-gray-500 mt-4 text-center">
              Free delivery on orders above Rs 500
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
