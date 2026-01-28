import React, { useEffect, useState } from "react";

const API_URL = "https://697788785b9c0aed1e86bfe2.mockapi.io/api/v1/phone";

const StorePage = ({ showDetail, addToCart }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("all"); 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleFilterChange = (e) => {
    setFilterType(e.target.value);
  };

  // Filter phone type
  const filteredProducts =
    filterType === "all"
      ? products
      : products.filter((p) => p.type === filterType);

  if (loading) {
    return <div className="text-center text-gray-600">Đang tải sản phẩm...</div>;
  }

  return (
    <div className="px-8 py-6">
      {/* Dropdown filter */}
      <div className="mb-6">
        <label className="mr-2 font-semibold">Lọc theo loại:</label>
        <select
          value={filterType}
          onChange={handleFilterChange}
          className="border rounded px-3 py-1"
        >
          <option value="all">Tất cả</option>
          <option value="Samsung">Samsung</option>
          <option value="Iphone">Iphone</option>
        </select>

      </div>

      {/* Phone List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full object-cover rounded-md mb-4"
            />
            <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
            <p className="text-gray-600 mt-2">{product.desc}</p>
            <p className="text-blue-600 font-bold mt-2">
              {product.price.toLocaleString("vi-VN")} VND
            </p>
            <button
              className="cursor-pointer mt-4 mr-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              onClick={() => showDetail(product)}
            >
              Xem chi tiết
            </button>
            <button
              className="cursor-pointer mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              onClick={() => addToCart(product)}
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StorePage;