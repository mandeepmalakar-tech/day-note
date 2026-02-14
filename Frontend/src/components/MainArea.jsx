import React from "react";
import Header from "./Header";
import NavFilter from "./NavFilter";
import TopCardArea from "./TopCardArea";
import BottomCardArea from "./BottomCardArea";
function MainArea() {
  return (
    <div className="Right-Side-Bar w-[83%] h-screen select-none bg-white rounded-t-3xl flex flex-col">
      <Header />
      <div className="content-area w-full h-[88%] bg-zinc-200/50 rounded-tl-[10px] overflow-hidden py-6 px-8 font-SFBold">
        <div className="w-full h-full">
          <h1 className="text-[1.8rem]">Recent Folders</h1>
            <NavFilter />
            <TopCardArea />
            {/* My Notes Text Container */}
            <div className="mid-area w-full h-[3vw] flex justify-start items-end">
              <h1 className="text-[1.8rem]">My Notes</h1>
            </div>
            <NavFilter />
            {/* Your Big Notes Card will be here */}
            <BottomCardArea />
        </div>
      </div>
    </div>
  );
}

export default MainArea;
