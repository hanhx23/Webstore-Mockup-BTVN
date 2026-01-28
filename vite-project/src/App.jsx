import React, { useState } from "react";
import AdminPage from "./admin/AdminPage";
import MainLayout from "./admin/MainLayout";
import Parent from "./customer/Parent";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [cartCount, setCartCount] = useState(0);
  const [showCartList, setShowCartList] = useState(null);

  const pages = {
    store: (
      <Parent
        setCartCount={setCartCount}
        setShowCartList={setShowCartList}
      />
    ),
    admin: <AdminPage />,
  };

  if (currentPage === "home") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center relative"
        style={{ backgroundImage: "url('/img/bg-homepage.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 text-center mb-12">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg">
            HOME PAGE
          </h1>
        </div>

        <div className="relative z-10 flex gap-16">
          {/* Admin page */}
          <div
            onClick={() => setCurrentPage("admin")}
            className="bg-white/80 rounded-xl shadow-lg p-6 text-center cursor-pointer hover:scale-105 transition-transform duration-300"
          >
            <img
              src="/img/admin.png"
              alt="Admin"
              className="w-48 h-48 mx-auto mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-800">Admin Page</h2>
          </div>

          {/* Store page */}
          <div
            onClick={() => setCurrentPage("store")}
            className="cursor-pointer bg-white/80 rounded-xl shadow-lg p-6 text-center hover:scale-105 transition-transform duration-300"
          >
            <img
              src="/img/buyer.png"
              alt="Store"
              className="w-48 h-48 mx-auto mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-800">Store Page</h2>
          </div>
        </div>
      </div>
    );
  }

  // Render layout for store or admin
  return (
    <MainLayout
      onNavigate={setCurrentPage}
      currentPage={currentPage}
      countCart={cartCount}
      showCartList={showCartList}
    >
      {pages[currentPage]}
    </MainLayout>
  );
};

export default App;