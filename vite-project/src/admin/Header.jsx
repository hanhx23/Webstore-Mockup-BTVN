const Header = ({ onNavigate, currentPage, countCart, showCartList }) => {
  return (
    <header className="bg-gray-800 text-white px-8 py-4 flex justify-between">
      <div className="font-bold text-lg">🤖 Cyber Phone</div>
      <nav className="flex gap-6 items-center">
        <button className="cursor-pointer" onClick={() => onNavigate("home")}>
          Home
        </button>

        {currentPage === "admin" && (
          <button className="cursor-pointer" onClick={() => onNavigate("store")}>
            Store
          </button>
        )}

        {currentPage === "store" && countCart !== undefined && (
          <div className="relative cursor-pointer" onClick={showCartList}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 
                2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 
                100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {countCart > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {countCart}
              </span>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;