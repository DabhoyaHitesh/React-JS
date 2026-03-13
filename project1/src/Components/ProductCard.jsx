import React from 'react'

const ProductCard = ({data}) => {
    console.log(data)
  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100">

      <div className="bg-white rounded-3xl shadow-lg w-[320px] overflow-hidden">

        {/* Image */}
        <img
          src={data.photo}
          alt="Ice Cream"
          className="w-full h-56 object-cover"
        />

        {/* Content */}
        <div className="p-5">

          <h2 className="text-xl font-bold text-gray-800">
            {data.name}
          </h2>

          {/* Tags */}
          <div className="flex gap-3 text-sm text-gray-500 mt-2">
            <span>{data.tags}</span>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-sm mt-3">
            {data.discription}
            {/* Toppings */}
          <div className="abc flex gap-2 mt-3  items-center">
            Toppings
            <span className="px-3  bg-gray-100 rounded-full text-xs border ">
              Choco chips
            </span>
            <span className="px-3  bg-gray-100 rounded-full text-xs border ">
              Nuts
            </span>
          </div>

          </p>

          
          {/* Price + Button */}
          <div className="flex items-center justify-between mt-5">

            <div>
              <h3 className="text-xl font-bold text-orange-500">
                {data.price}
              </h3>
              <p className="text-xs text-gray-400">
                {data.delivery}
              </p>
            </div>

            <button className="bg-orange-400 hover:bg-yellow-500 text-black px-14 py-1 rounded-full font-semibold shadow-md">
              Add to cart
            </button>

          </div>

        </div>
      </div>

    </div>
  );
};

export default ProductCard;