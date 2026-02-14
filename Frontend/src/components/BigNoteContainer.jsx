import React from 'react'
import BigNoteCard from './BigNoteCard'

function BigNoteContainer() {
  return (
    <div className='max-w-[82%] flex relative overflow-x-auto no-scrollbar gap-6 scroll-smooth pt-2'>
       <BigNoteCard />
       <BigNoteCard />
       <BigNoteCard />
       <BigNoteCard />
       <BigNoteCard />
       <BigNoteCard />
       <BigNoteCard />
    </div>
  )
}

export default BigNoteContainer