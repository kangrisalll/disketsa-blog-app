import React from "react";
import WebLayout from "./components/Templates/WebLayout";
import PhoneLayout from "./components/Templates/PhoneLayout";

import Mobilesketsaiklan from "./components/Organisms/Mobilesketsaiklan";
import EmptyContent from "./components/Organisms/Emptycontent";
import Websketsaplus from "./components/Organisms/Websketsaplus";
import Mobilesketsaplus from "./components/Organisms/Mobilesketsaplus";

const SketsaPlus = () => {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="hidden md:block">
        <WebLayout>
          <Websketsaplus />
        </WebLayout>
      </div>
      <div className="md:hidden">
        <PhoneLayout>
          <Mobilesketsaplus />
        </PhoneLayout>
      </div>
    </main>
  );
};

export default SketsaPlus;
