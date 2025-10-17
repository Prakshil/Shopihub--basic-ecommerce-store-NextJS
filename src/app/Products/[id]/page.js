import Singleproduct from "@/Components/singleProduct";

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const data = await res.json();
//   console.log(data);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Singleproduct products={data} />
    </div>
  );
}