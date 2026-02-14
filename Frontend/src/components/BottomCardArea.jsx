import React from 'react'
import BigNoteContainer from './BigNoteContainer'
import FolderCreator from './FolderCreator'

function BottomCardArea() {
  return (
    <div className="top-card-area w-full flex items-center gap-6">
      <BigNoteContainer />
      <FolderCreator />
    </div>
  )
}

export default BottomCardArea