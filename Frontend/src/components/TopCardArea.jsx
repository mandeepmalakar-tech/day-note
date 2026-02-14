import React from "react";
import CardContainer from "./CardContainer";
import FolderCreator from "./FolderCreator";
function TopCardArea() {
  return (
    <div className="top-card-area w-full flex items-center gap-6">
      <CardContainer />
      <FolderCreator />
    </div>
  );
}

export default TopCardArea;
