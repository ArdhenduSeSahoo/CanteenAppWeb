import NavbarCanteen from "../../components/NavBarCanteen";

const CanteenLayout = ({ children }) => {
  return (
    <>
      <div className="min-h-screen">
        <div className="bg-blobs" />
        <NavbarCanteen />
        <main className="pb-24 sm:pb-10">{children}</main>
      </div>
    </>
  );
};

export default CanteenLayout;
