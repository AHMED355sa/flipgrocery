import React from "react";

export default function FlipGrocery() {
  const products = [
    { id: 1, name: "Bananas (1kg)", price: 49 },
    { id: 2, name: "Tomatoes (1kg)", price: 69 },
    { id: 3, name: "Paneer (500g)", price: 120 },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="bg-blue-600 text-white p-4 text-center text-2xl font-bold">FlipGrocery</header>
      <main className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded-lg shadow hover:shadow-md transition">
            <div className="font-semibold">{p.name}</div>
            <div className="text-green-600 font-bold mt-1">₹{p.price}</div>
            <button className="mt-2 w-full bg-blue-600 text-white py-1 rounded">Add to Cart</button>
          </div>
        ))}
      </main>
      <footer className="bg-gray-100 text-center py-4 mt-6 text-sm text-gray-500">
        © {new Date().getFullYear()} FlipGrocery
      </footer>
    </div>
  );
}
