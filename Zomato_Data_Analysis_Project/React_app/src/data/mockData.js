const restaurants = [
  {
    id: 1,
    name: 'Pizza Palace',
    image: 'https://images.unsplash.com/photo-1511689915989-48d328c127b7?w=400&h=300&fit=crop',
    rating: 4.5,
    cuisine: 'Italian, Pizza',
    deliveryTime: 30,
    deliveryCharge: 40,
    location: 'Downtown',
    description: 'Authentic Italian pizzas with fresh ingredients',
    menu: [
      { id: 1, name: 'Margherita Pizza', price: 250, category: 'Pizza' },
      { id: 2, name: 'Pepperoni Pizza', price: 320, category: 'Pizza' },
      { id: 3, name: 'Garlic Bread', price: 100, category: 'Sides' },
      { id: 4, name: 'Caesar Salad', price: 150, category: 'Salad' },
      { id: 5, name: 'Coke 250ml', price: 50, category: 'Beverages' }
    ]
  },
  {
    id: 2,
    name: 'Spice Kitchen',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cda687?w=400&h=300&fit=crop',
    rating: 4.3,
    cuisine: 'Indian, North Indian',
    deliveryTime: 25,
    deliveryCharge: 30,
    location: 'Midtown',
    description: 'Delicious Indian cuisine with authentic spices',
    menu: [
      { id: 6, name: 'Butter Chicken', price: 280, category: 'Main Course' },
      { id: 7, name: 'Paneer Tikka', price: 220, category: 'Starters' },
      { id: 8, name: 'Garlic Naan', price: 60, category: 'Bread' },
      { id: 9, name: 'Biryani', price: 250, category: 'Main Course' },
      { id: 10, name: 'Lassi', price: 80, category: 'Beverages' }
    ]
  },
  {
    id: 3,
    name: 'Burger Bites',
    image: 'https://images.unsplash.com/photo-1586190936529-385d3b954476?w=400&h=300&fit=crop',
    rating: 4.1,
    cuisine: 'American, Fast Food',
    deliveryTime: 20,
    deliveryCharge: 25,
    location: 'Uptown',
    description: 'Juicy burgers and crispy fries',
    menu: [
      { id: 11, name: 'Classic Burger', price: 180, category: 'Burgers' },
      { id: 12, name: 'Cheese Burger', price: 220, category: 'Burgers' },
      { id: 13, name: 'French Fries', price: 100, category: 'Sides' },
      { id: 14, name: 'Fried Chicken Burger', price: 250, category: 'Burgers' },
      { id: 15, name: 'Milkshake', price: 120, category: 'Beverages' }
    ]
  },
  {
    id: 4,
    name: 'Sushi Symphony',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    rating: 4.6,
    cuisine: 'Japanese, Sushi',
    deliveryTime: 35,
    deliveryCharge: 50,
    location: 'Downtown',
    description: 'Fresh sushi and Japanese delicacies',
    menu: [
      { id: 16, name: 'California Roll', price: 320, category: 'Sushi' },
      { id: 17, name: 'Dragon Roll', price: 380, category: 'Sushi' },
      { id: 18, name: 'Veggie Roll', price: 280, category: 'Sushi' },
      { id: 19, name: 'Miso Soup', price: 120, category: 'Soup' },
      { id: 20, name: 'Green Tea', price: 90, category: 'Beverages' }
    ]
  },
  {
    id: 5,
    name: 'Taco Fiesta',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    rating: 4.2,
    cuisine: 'Mexican, Street Food',
    deliveryTime: 28,
    deliveryCharge: 35,
    location: 'Midtown',
    description: 'Authentic Mexican street food',
    menu: [
      { id: 21, name: 'Chicken Tacos', price: 200, category: 'Tacos' },
      { id: 22, name: 'Beef Tacos', price: 230, category: 'Tacos' },
      { id: 23, name: 'Nachos', price: 180, category: 'Appetizers' },
      { id: 24, name: 'Quesadilla', price: 240, category: 'Main' },
      { id: 25, name: 'Margarita', price: 150, category: 'Beverages' }
    ]
  },
  {
    id: 6,
    name: 'Dessert Dreams',
    image: 'https://images.unsplash.com/photo-1577080643815-83df44fe6bbb?w=400&h=300&fit=crop',
    rating: 4.4,
    cuisine: 'Desserts, Bakery',
    deliveryTime: 15,
    deliveryCharge: 20,
    location: 'Downtown',
    description: 'Sweet cakes and pastries',
    menu: [
      { id: 26, name: 'Chocolate Cake', price: 150, category: 'Cakes' },
      { id: 27, name: 'Cheesecake', price: 180, category: 'Cakes' },
      { id: 28, name: 'Croissant', price: 80, category: 'Pastry' },
      { id: 29, name: 'Brownie', price: 100, category: 'Pastry' },
      { id: 30, name: 'Coffee', price: 60, category: 'Beverages' }
    ]
  }
]

export default restaurants
