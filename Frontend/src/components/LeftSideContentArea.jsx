import React from 'react'
import girlAvatar from '../assets/Images/girlAvatar.png'
import TrashIcon from './ui/trash-icon'
import AppleBrandLogo from './ui/apple-brand-logo'
import BrandWindowsIcon from './ui/brand-windows-icon'
import WashingMachineIcon from './ui/washing-machine-icon'

function LeftSideContentArea() {
  return (
     <div className="left-side-content-area w-full h-[88%]">
        <div className="top-menu-area w-full h-[48%]  px-6 font-SFBold font-bold flex flex-col gap-2 pt-8 opacity-[0.5]">
            <div className="first-option w-full py-1 flex pl-5 gap-2">
                <BrandWindowsIcon />
                <h2 className='cursor-pointer'>Calendar</h2>
            </div>
            <div className="first-option w-full py-3 flex pl-5 gap-2">
                <WashingMachineIcon />
                <h2 className='cursor-pointer'>Archive</h2>
            </div>
            <div className="first-option w-full py-3 flex pl-5 gap-2">
                <TrashIcon />
                <h2 className='cursor-pointer'>Trash</h2>
            </div>
        </div>
        
        <div className="bottom-upgrade-pro-area w-full h-[52%] px-6 font-SFMedium flex flex-col items-end justify-end pb-7">
            <div className="description-container text-center">
                <p className='leading-none opacity-[0.4]'>Want to know who is Sonu kumar and Mandeep kumar let'see ?</p>
            </div>
            <div className="image-container w-full h-[12vw]  flex justify-center items-center overflow-hidden">
                <img src={girlAvatar} alt="studyAvatar" />
            </div>
            <button className='upgrade-button w-full py-2.5 cursor-pointer bg-[#243977] rounded-sm  text-white/80'>Upgrade Pro</button>
        </div>
     </div>
  )
}

export default LeftSideContentArea