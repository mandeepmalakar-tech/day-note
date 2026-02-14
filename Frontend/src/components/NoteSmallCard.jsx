import React from 'react'
import FileDescriptionIcon from './ui/file-description-icon'
import DotsHorizontalIcon from './ui/dots-horizontal-icon'
import { FaFile } from "react-icons/fa6";


function NoteSmallCard({bgColor="#3b82f6", iconColor="#f7f8fa" }) {
  return (
    <div className="card w-[17vw] h-[11vw] rounded-lg overflow-hidden shrink-0 relative" style={{ backgroundColor: bgColor }}>
        <div className="card-top-area w-full h-[5.3vw]  px-4 flex justify-between items-center">
            <FaFile size={"2.8rem"} color={iconColor}/>
            {/* <FileDescriptionIcon size={"3rem"} /> Animated File Icon  */}
            <DotsHorizontalIcon size={"1.8rem"} className="opacity-[0.5]" />
        </div>
        <div className="card-bottom-area w-full h-[4vw] absolute bottom-0  px-4 flex flex-col  items-start">
           <h1>Movie Review</h1>
           <p className='opacity-[0.4] text-[0.7rem]'>10-10-2020</p>
        </div>
    </div>
  )
}

export default NoteSmallCard