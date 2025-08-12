import React from 'react'
import Home from './components/pages/home'
import NoteState from './components/context/noteStates'

function App() {
  return (
    <>
      <NoteState>
        <Home />
      </NoteState>
    </>

  )
}

export default App
