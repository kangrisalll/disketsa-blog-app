import React from "react";
import WebLayout from "./components/Templates/WebLayout";
import WebContent from "./components/Organisms/Webcontent";
import PhoneLayout from "./components/Templates/PhoneLayout";
import Mobilecontent from "./components/Organisms/Mobilecontent";

const Home = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="hidden md:block">
        <WebLayout>
          <WebContent />
        </WebLayout>
      </div>
      <div className="md:hidden">
        <PhoneLayout>
          <Mobilecontent />
        </PhoneLayout>
      </div>
    </main>
  );
};

export default Home;
