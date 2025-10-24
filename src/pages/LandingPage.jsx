import React, { useState } from "react";

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-sans text-gray-900 bg-gradient-to-b from-orange-50 to-orange-100">
      
      {/* Hero Section */}
      <section className="text-center py-24 bg-gradient-to-r from-orange-400 to-orange-600 text-white">
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">Welcome to Swiggy 🍔</h1>
        <p className="text-xl mb-8 drop-shadow-sm">Delicious meals, groceries & dineout services at your doorstep</p>
        <button className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transform transition">
          Get Started
        </button>
      </section>

      {/* Explore Services Section */}
      <section id="services" className="py-20 text-center">
        <h3 className="text-4xl font-bold mb-12 text-orange-800">Explore Our Services</h3>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Food Delivery */}
          <div className="p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/3081/3081270.png" alt="Food Delivery" className="w-20 mx-auto mb-6"/>
            <h4 className="text-2xl font-semibold mb-3 text-orange-600">Food Delivery</h4>
            <p className="text-gray-600 mb-5">Get your favorite meals delivered hot and fresh.</p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition">
              Order Now
            </button>
          </div>

          {/* Instamart */}
          <div className="p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/2910/2910764.png" alt="Instamart" className="w-20 mx-auto mb-6"/>
            <h4 className="text-2xl font-semibold mb-3 text-orange-600">Instamart</h4>
            <p className="text-gray-600 mb-5">Groceries delivered to your doorstep in minutes.</p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition">
              Shop Now
            </button>
          </div>

          {/* Dineout */}
          <div className="p-8 bg-white rounded-3xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/4333/4333609.png" alt="Dineout" className="w-20 mx-auto mb-6"/>
            <h4 className="text-2xl font-semibold mb-3 text-orange-600">Dineout</h4>
            <p className="text-gray-600 mb-5">Reserve tables at top restaurants near you.</p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Meal Time Section */}
      <section id="mealtime" className="py-20 text-center bg-orange-50">
        <h3 className="text-4xl font-bold mb-12 text-orange-800">Anytime Meals 🍽️</h3>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Breakfast */}
          <div className="p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921820.png" alt="Breakfast" className="w-20 mx-auto mb-6"/>
            <h4 className="text-2xl font-semibold mb-3 text-orange-600">Breakfast</h4>
            <p className="text-gray-600 mb-5">7:00 AM - 12:00 PM</p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition">
              Order Now
            </button>
          </div>

          {/* Lunch */}
          <div className="p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921821.png" alt="Lunch" className="w-20 mx-auto mb-6"/>
            <h4 className="text-2xl font-semibold mb-3 text-orange-600">Lunch</h4>
            <p className="text-gray-600 mb-5">12:00 PM - 5:00 PM</p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition">
              Order Now
            </button>
          </div>

          {/* Dinner */}
          <div className="p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921823.png" alt="Dinner" className="w-20 mx-auto mb-6"/>
            <h4 className="text-2xl font-semibold mb-3 text-orange-600">Dinner</h4>
            <p className="text-gray-600 mb-5">5:00 PM - 11:30 PM</p>
            <button className="bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition">
              Order Now
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="whychoose" className="py-20 text-center">
        <h3 className="text-4xl font-bold mb-12 text-orange-800">Why Choose swiggy?</h3>
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="p-8 bg-gradient-to-r from-orange-100 to-orange-200 rounded-3xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/706/706164.png" alt="Fast Delivery" className="w-16 mx-auto mb-4"/>
            <h4 className="text-2xl font-semibold mb-2 text-orange-700">Superfast Delivery</h4>
            <p>Delivered within 30 minutes, fresh and hot every time.</p>
          </div>

          <div className="p-8 bg-gradient-to-r from-orange-100 to-orange-200 rounded-3xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/3203/3203071.png" alt="Live Tracking" className="w-16 mx-auto mb-4"/>
            <h4 className="text-2xl font-semibold mb-2 text-orange-700">Live Tracking</h4>
            <p>Track your delivery in real time from kitchen to doorstep.</p>
          </div>

          <div className="p-8 bg-gradient-to-r from-orange-100 to-orange-200 rounded-3xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
            <img src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png" alt="Top Restaurants" className="w-16 mx-auto mb-4"/>
            <h4 className="text-2xl font-semibold mb-2 text-orange-700">Top Restaurants</h4>
            <p>Choose from the best-rated restaurants in your city.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-700 text-white py-10 text-center">
        <p className="text-lg font-medium mb-2">© 2025 FoodGo | All Rights Reserved</p>
        <p className="text-sm opacity-90">Made with ❤️ using React + Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default LandingPage;
