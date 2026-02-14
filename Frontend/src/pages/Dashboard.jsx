import React from 'react'
import LeftSideBar from '../components/LeftSideBar'
import MainArea from '../components/MainArea'

function Dashboard() {
  return (
    <div className="Dashboard w-full min-h-screen bg-white-400 flex">
        <LeftSideBar /> 
        <MainArea />
    </div>
  )
}

export default Dashboard