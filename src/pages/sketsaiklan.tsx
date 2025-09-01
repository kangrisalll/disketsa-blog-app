import React from "react";
import WebLayout from "./components/Templates/WebLayout";
import PhoneLayout from "./components/Templates/PhoneLayout";
import Websketsaiklan from "./components/Organisms/Websketsaiklan";
import Mobilesketsaiklan from "./components/Organisms/Mobilesketsaiklan";

const SketsaIklan = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="hidden md:block">
        <WebLayout>
          <Websketsaiklan />
        </WebLayout>
      </div>
      <div className="md:hidden">
        <PhoneLayout>
          <Mobilesketsaiklan />
        </PhoneLayout>
      </div>
    </main>
  );
};

export default SketsaIklan;
