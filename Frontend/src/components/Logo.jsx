import React from 'react'

function Logo({ textColor, width=80, height=12, circleRadiusColor="black"}) {
  return (
    <div className={`logo-area w-[${width}%] h-[${height}%] flex justify-center gap-2 items-center text-${textColor}`}>
        <div className="circle-container py-4 px-4 flex relative">
          <div className={`circle-dot w-5 h-5 rounded-full bg-${circleRadiusColor}`}></div>
          <div className={`circle-dot w-5 h-5 rounded-full bg-transparent border-2 border-${circleRadiusColor} absolute ml-3`}></div>
        </div>
        <h1
          style={{ letterSpacing: "0.3rem" }}
          className="text-[1.3rem] font-SFBold cursor-pointer"
        >
          MINO
        </h1>
      </div>
  )
}

export default Logo