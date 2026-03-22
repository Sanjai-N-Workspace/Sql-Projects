import { Link } from 'react-router-dom'

function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant.id}`}>
      <div className="restaurant-card bg-white rounded-lg overflow-hidden cursor-pointer">
        <div className="relative overflow-hidden bg-gray-200 h-48">
          <img 
            src={restaurant.image} 
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full font-bold text-sm">
            {restaurant.rating}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-bold text-lg text-gray-800 mb-1">
            {restaurant.name}
          </h3>
          
          <p className="text-gray-600 text-sm mb-2">
            {restaurant.cuisine}
          </p>

          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-700 text-sm font-medium">
              {restaurant.deliveryTime} mins
            </span>
            <span className="text-gray-700 text-sm">
              Rs {restaurant.deliveryCharge} delivery
            </span>
          </div>

          <p className="text-gray-600 text-sm">
            {restaurant.location}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default RestaurantCard
