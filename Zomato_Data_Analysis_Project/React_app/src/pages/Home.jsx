import { useState, useMemo } from 'react'
import SearchBar from '../components/SearchBar'
import RestaurantCard from '../components/RestaurantCard'
import restaurants from '../data/mockData'

function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('')

  const cuisines = useMemo(() => {
    const allCuisines = new Set()
    restaurants.forEach(restaurant => {
      restaurant.cuisine.split(',').forEach(c => {
        allCuisines.add(c.trim())
      })
    })
    return Array.from(allCuisines).sort()
  }, [])

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(restaurant => {
      const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCuisine = selectedCuisine === '' || restaurant.cuisine.includes(selectedCuisine)
      return matchesSearch && matchesCuisine
    })
  }, [searchTerm, selectedCuisine])

  return (
    <div className="zomato-container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Order Food Online
        </h1>
        <p className="text-gray-600 text-lg">
          Discover the best restaurants in your area
        </p>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCuisine={selectedCuisine}
        onCuisineChange={setSelectedCuisine}
        cuisines={cuisines}
      />

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6" id="restaurants">
          Featured Restaurants ({filteredRestaurants.length})
        </h2>

        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No restaurants found. Try adjusting your search.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
