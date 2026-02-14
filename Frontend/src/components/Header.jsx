import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import profilePicture from '../assets/Images/Virat Kohli 👑 B&W Image - Copy.jpeg'
import SearchBox from './SearchBox';

function Header() {
  return (
    <div className='Header select-none w-full h-[12%] font-SFMedium pr-6 pl-6 bg-white flex justify-between items-center'>
        <h1 style={{ letterSpacing: '-0.16rem' }} className='text-[2.7rem]'>MY NOTES</h1>
        <SearchBox />
        <div className='right-area px-5  gap-3 h-full flex justify-end items-center'>
            <h2 className='font-semibold text-[1rem] opacity-[0.7]'>Mandeep</h2>
            <div className="profile-container w-8 h-8 rounded-full overflow-hidden">
                <img className='object-cover object-center' src={profilePicture} alt="profile-picture" />
            </div>
            <GiHamburgerMenu className='ml-4 opacity-[0.6] cursor-pointer' size={25} />
        </div>
    </div>
  )
}
  
export default Header