import ProductList from "@/Components/ProductList";
import React from "react";

export default async function ProductsPage() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  // console.log(data);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">Products</h1>
      <ProductList products={data.products} />
    </div>
  );
}