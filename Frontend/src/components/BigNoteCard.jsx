import React from "react";
import PenIcon from './ui/pen-icon'
import ClockIcon from './ui/clock-icon'
function BigNoteCard() {
  return (
    <div className="card w-[17vw] h-[15vw] bg-green-300 px-6 py-4 rounded-lg overflow-hidden shrink-0 relative">
      <p className="opacity-[0.4] text-[0.7rem]">10-10-2020</p>
      <div className="note-heading-and-icon-container opacity-[0.8] w-full h-[2.3vw] border-b-2 flex justify-between items-start">
        <h1 className="">Mid test exam</h1>
        <PenIcon
          size={"1.3rem"}
          className="bg-black text-white px-1 py-1 rounded"
        />
      </div>
      <div className="desc-container w-full h-[7vw]  leading-tight mt-2">
        <p className="line-clamp-6 text-[0.9rem] font-SFRegular opacity-[0.7]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum
          voluptatum qui porro, asperiores distinctio quisquam nostrum officia,
          molestiae officiis saepe adipisci omnis soluta obcaecati, ea numquam
          impedit fugit aperiam praesentium neque suscipit modi alias
          perspiciatis error delectus. Aliquam ad quae omnis libero sunt ab,
          voluptas illum quos ea dolore excepturi.
        </p>
      </div>
      <div className="timer-and-clock-container w-full py-4  flex gap-2 items-center text-[0.8rem]">
        <ClockIcon size={"1.2rem"} />
        <p className="opacity-[0.6]">4:30 PM, Monday</p>
      </div>
    </div>
  );
}

export default BigNoteCard;
