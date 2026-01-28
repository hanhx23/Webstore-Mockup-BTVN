import Header from "./Header";
import Footer from "./Footer";

const MainLayout = ({ children, onNavigate, currentPage, countCart, showCartList }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header
        onNavigate={onNavigate}
        currentPage={currentPage}
        countCart={currentPage === "store" ? countCart : undefined}
        showCartList={currentPage === "store" ? showCartList : undefined}
      />
      <main className="flex-1 px-8 py-6">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;