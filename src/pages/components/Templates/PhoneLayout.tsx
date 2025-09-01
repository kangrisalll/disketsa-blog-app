import React from "react";
import Footer from "../Organisms/Footer";
import Header from "../Organisms/Header";

const PhoneLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default PhoneLayout;
