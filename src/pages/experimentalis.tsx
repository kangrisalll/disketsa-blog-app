import React from "react";
import WebLayout from "./components/Templates/WebLayout";
import PhoneLayout from "./components/Templates/PhoneLayout";

import Mobilesketsaiklan from "./components/Organisms/Mobilesketsaiklan";
import EmptyContent from "./components/Organisms/Emptycontent";

const Experimentalis = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="hidden md:block">
        <WebLayout>
          <EmptyContent title="#Experimentalis" />
        </WebLayout>
      </div>
      <div className="md:hidden">
        <PhoneLayout>
          <EmptyContent title="#Experimentalis" />
        </PhoneLayout>
      </div>
    </main>
  );
};

export default Experimentalis;
