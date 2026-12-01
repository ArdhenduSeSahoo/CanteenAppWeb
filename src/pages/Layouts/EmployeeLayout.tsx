import Navbar from "../../components/Navbar";
import CartBar from "../../components/CartBar";

const EmployeeLayout = ({ children }) => {
  return (
    <>
      <div className="min-h-screen">
        <div className="bg-blobs" />
        <Navbar />
        <main className="pb-24 sm:pb-10">{children}</main>
        <CartBar />
      </div>
    </>
  );
};

export default EmployeeLayout;
