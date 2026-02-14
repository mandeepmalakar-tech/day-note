import React from "react";
import Logo from "./Logo";
import LeftSideContentArea from "./LeftSideContentArea";

function LeftSideBar() {
  return (
    <div className="left-sidebar w-[17%] h-screen ">
      <Logo />
      <LeftSideContentArea />
    </div>
  );
}

export default LeftSideBar;
