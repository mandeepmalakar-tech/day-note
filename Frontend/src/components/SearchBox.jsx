import React from "react";
import { IoSearchOutline } from "react-icons/io5";
function SearchBox() {
  return (
    <div className="search-container pl-4 bg-zinc-100 flex items-center justify-center">
      <IoSearchOutline size={25} className="cursor-pointer text-zinc-500" />
      <input
        type="text"
        placeholder="Search"
        className="py-3 px-6 bg-zinc-100 outline-0 placeholder:opacity-[0.7]"
      />
    </div>
  );
}

export default SearchBox;
