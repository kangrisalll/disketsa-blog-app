import React from "react";
import Header from "../Organisms/Header";
import Footer from "../Organisms/Footer";

const WebLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default WebLayout;
