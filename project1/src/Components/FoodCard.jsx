import React from 'react'

const FoodCard = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200">

      <div className="relative w-64 bg-white rounded-3xl shadow-2xl pt-20 pb-10 px-6 text-center">

        {/* Top Image */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=200&h=200&fit=crop"
            alt="food"
            className="w-28 h-28 rounded-full object-cover border-6 border-amber-950 shadow-lg"
          />
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-700">
          Ayam Geprek
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          Kentucky pedes with nasi
        </p>

        {/* Plus Button */}
        <button className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-slate-700 text-white text-2xl rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition">
          +
        </button>

      </div>

    </div>
    )
}

export default FoodCard;