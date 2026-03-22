import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import restaurants from '../data/mockData'

function RestaurantDetails({ addToCart }) {
  const { id } = useParams()
  const [notification, setNotification] = useState('')
  
  const restaurant = restaurants.find(r => r.id === parseInt(id))

  if (!restaurant) {
    return (
      <div className="zomato-container py-12">
        <p className="text-center text-gray-600 text-lg">Restaurant not found</p>
      </div>
    )
  }

  const handleAddToCart = (item) => {
    addToCart(item)
    setNotification(`${item.name} added to cart!`)
    setTimeout(() => setNotification(''), 2000)
  }

  const categories = [...new Set(restaurant.menu.map(item => item.category))]

  return (
    <div className="zomato-container py-8">
      <Link to="/" className="text-red-500 hover:text-red-600 font-medium mb-6 inline-block">
        Back to Restaurants
      </Link>

      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="relative h-64 overflow-hidden">
          <img 
            src={restaurant.image} 
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {restaurant.name}
          </h1>
          
          <p className="text-gray-600 mb-4">
            {restaurant.description}
          </p>

          <div className="flex gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg">{restaurant.rating}</span>
              <span className="text-gray-600">Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold">{restaurant.deliveryTime}</span>
              <span className="text-gray-600">mins</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold">Rs {restaurant.deliveryCharge}</span>
              <span className="text-gray-600">Delivery</span>
            </div>
            <div className="text-gray-600">
              {restaurant.location}
            </div>
          </div>
        </div>
      </div>

      {notification && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          {notification}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="space-y-8">
            {categories.map(category => (
              <div key={category} className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  {category}
                </h2>

                <div className="space-y-4">
                  {restaurant.menu
                    .filter(item => item.category === category)
                    .map(item => (
                      <div 
                        key={item.id}
                        className="flex justify-between items-center border-b pb-4 last:border-b-0"
                      >
                        <div className="flex-grow">
                          <h3 className="font-medium text-gray-800">
                            {item.name}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            Rs {item.price}
                          </p>
                        </div>

                        <button
                          onClick={() => handleAddToCart(item)}
                          className="ml-4 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h3 className="font-bold text-lg text-gray-800 mb-4">
              About
            </h3>
            
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <p className="font-medium text-gray-800">Cuisine</p>
                <p>{restaurant.cuisine}</p>
              </div>
              
              <div>
                <p className="font-medium text-gray-800">Delivery</p>
                <p>{restaurant.deliveryTime} minutes</p>
              </div>
              
              <div>
                <p className="font-medium text-gray-800">Location</p>
                <p>{restaurant.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RestaurantDetails
