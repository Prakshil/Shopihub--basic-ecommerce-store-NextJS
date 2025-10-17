"use client";
import React from "react";

const Singleproduct = ({ products }) => {
  // console.log(products);

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4 text-neutral-200">
      {/* Product Info */}
  <div className="flex flex-col md:flex-row gap-6 mb-8 p-4 w-full md:w-[900px] mx-auto border border-neutral-800 rounded-xl bg-neutral-900">
        {/* Image */}
        <div className="md:w-1/2 flex flex-col items-center rounded-xl overflow-hidden">
          <img
            src={products.thumbnail}
            alt={products.title}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Details */}
        <div className="md:w-1/2">
          <p className="text-blue-400 font-semibold mb-2">
            {products.category}
          </p>

          <h1 className="text-2xl font-bold text-white mb-3">
            {products.title}
          </h1>

          <p className="text-neutral-300 mb-4">{products.description}</p>

          <div className="flex items-center mb-2 gap-2">
            <p className="text-blue-400 font-bold text-xl">${products.price}</p>

            {products.discountPercentage && (
              <span className="text-xs text-red-400 line-through">
                $
                {(
                  (products.price * 100) /
                  (100 - products.discountPercentage)
                ).toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-amber-500 mb-2">
            Brand: <span className="font-medium">{products.brand}</span>
          </p>

          {products.rating && (
            <p className="text-yellow-500 font-medium mb-2">⭐ {products.rating}</p>
          )}

          <p className={`mb-4 font-medium ${products.stock > 0 ? "text-green-500" : "text-red-500"}`}>
            {products.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

          <div className="flex items-center gap-3">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm">
              Add to Cart
            </button>
            <button className="flex-1 border border-neutral-700 text-neutral-200 py-2 px-4 rounded-md">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Extra Info */}
      <div className="grid grid-cols-1 mt-10 md:grid-cols-2 gap-4 w-full md:w-[800px] mx-auto mb-10 px-2">
        {/* Meta Info */}
        {products.meta && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Meta Info</h3>
            <ul>
              {Object.entries(products.meta).map(([key, value]) => {
                return (
                  <li key={key} className="mb-1">
                    <span className="font-medium">{key}:</span> {value}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Reviews */}
        {products.reviews && products.reviews.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Reviews</h3>
            <ul className="space-y-2 text-sm">
              {products.reviews.map((review, idx) => (
                <li key={idx} className="border-b pb-1">
                  <p className="font-medium">{review.user}</p>
                  <p className="text-white">{review.comment}</p>
                  <p className="text-yellow-500 text-sm">⭐ {review.rating}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Share placeholder */}
        <div>
          <h3 className="text-lg font-semibold mb-2 text-white">Share</h3>
          <p className="text-sm text-neutral-400">Share links will appear here.</p>
        </div>

        {/* Tags */}
        {products.tags && products.tags.length > 0 && (
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-2 text-white">Tags</h3>
            <div className="flex flex-wrap gap-2 text-sm">
              {products.tags.map((tag, idx) => (
                <span key={idx} className="bg-neutral-800 text-neutral-200 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Singleproduct;