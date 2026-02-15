import React from 'react'

function LHeader() {
  return (
    <div className="LHeader w-full h-20 bg-amber-300 z-10 absolute flex justify-between">
        <div className="left w-[50%] h-full bg-red-400">
            <h1>Logo</h1>
        </div>
        <div className="left w-[50%] h-full bg-yellow-400"></div>
    </div>
  )
}

export default LHeader