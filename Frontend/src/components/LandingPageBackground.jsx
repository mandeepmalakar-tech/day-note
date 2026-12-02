import React from "react";
import Header from "./Header";
import MainArea from "./MainArea";
import LeftSideBar from "./LeftSideBar";
import Logo from "./Logo";
import { GiHamburgerMenu } from "react-icons/gi";


function LandingPageBackground() {
  return (
    <div className="min-h-screen w-full bg-[#020617] relative">
      {/* Green Orb Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#020617",
          backgroundImage: `
            linear-gradient(to right, rgba(71,85,105,0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(71,85,105,0.15) 1px, transparent 1px),
            radial-gradient(circle at 50% 60%, rgba(34,197,94,0.15) 0%, rgba(74,222,128,0.05) 40%, transparent 70%)
          `,
          backgroundSize: "40px 40px, 40px 40px, 100% 100%",
        }}
      />

      {/* Content - Add this div with z-10 */}
      <div className="relative z-10 flex">
        {/* Add your other components here */}
        <div className="LandingHeader w-full h-20 flex justify-between items-center px-16 font-TASA-ORBIT">
          <div className="left-side w-[30%] h-full flex items-center">
            <Logo
              textColor="white"
              width=""
              height=""
              circleRadiusColor="white"
            />
          </div>
          <div className="left-side w-[70%] h-full flex justify-end items-center gap-10 text-[1.3rem]">
            <h1 className="bg-gradient-to-r from-green-400 to-green-200 bg-clip-text text-transparent">
              Features
            </h1>
            <h1 className="bg-gradient-to-r from-green-400 to-green-200 bg-clip-text text-transparent">
              How It Works
            </h1>
            <h1 className="bg-gradient-to-r from-green-400 to-green-200 bg-clip-text text-transparent">
              Technologies
            </h1>
            <GiHamburgerMenu className="cursor-pointer text-green-200 text-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPageBackground;
