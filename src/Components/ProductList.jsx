"use client";
import { useRouter } from "next/navigation";
import React from "react";

const ProductList = ({ products }) => {
  const router = useRouter();
  // console.log(router)
  return (
    <div className="grid gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 transition-colors duration-200 flex flex-col overflow-hidden"
        >
          <div className="h-48 w-full relative">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between">
            <div className="text-center">
              <h2 className="text-lg font-semibold text-white line-clamp-2">
                {product.title}
              </h2>
              <p className="text-neutral-300 font-medium mt-2">${product.price}</p>
            </div>

            <div className="mt-4 flex items-center justify-center">
              <button
                className="w-full max-w-xs px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                onClick={() => router.push(`/Products/${product.id}`)}
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;