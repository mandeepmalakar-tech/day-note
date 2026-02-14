import React from "react";
import { FaFile } from "react-icons/fa6";
function FolderCreator() {
  return (
    <div className="folder-creator w-[10vw] h-[10vw] mr-8 select-none rounded-2xl border-2 border-dashed flex flex-col gap-1.5 justify-center items-center">
      <FaFile size={"1.6rem"} className="cursor-pointer" />
      <h1 className="cursor-pointer text-[1rem] opacity-[0.5]">New folder</h1>
    </div>
  );
}

export default FolderCreator;
