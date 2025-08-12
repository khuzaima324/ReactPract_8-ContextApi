import React, { useState } from 'react'
import NoteContext from './noteContext';

function NoteStates(props) {
  const state1 = {
    "name": "Khuzaima",
    "age": "20"
  }
  const [state, setState] = useState(state1);

  const update = () => {
    setTimeout(() => {
      setState({
        "name": "husnain",
        "age": "20"
      })
    }, 2000);
  }

  return (
    <NoteContext.Provider value={{ state, update }}>
      {props.children}
    </NoteContext.Provider>
  )
}

export default NoteStates
