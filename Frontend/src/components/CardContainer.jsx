import React from "react";
import NoteSmallCard from "./NoteSmallCard";

function CardContainer() {
  return (
    <>
        {/* OUTER wrapper → scroll handle karega */}
        <div className="m-w-[82%] flex relative overflow-x-auto no-scrollbar gap-6  scroll-smooth pt-6">
            <NoteSmallCard bgColor="#6DFFCC" iconColor="#000909" />
            <NoteSmallCard bgColor="#f7c7bd" iconColor="#bf774e" />
            <NoteSmallCard bgColor="#D7FBD3" iconColor="#001F0C" />
            <NoteSmallCard bgColor="#FFD9D9" iconColor="#520000" />
        </div>
    </>
  );
}

export default CardContainer;
