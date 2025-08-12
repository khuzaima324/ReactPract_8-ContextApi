import React, { useContext,useEffect } from 'react';
import NoteContext from '../context/noteContext';

function Home() {
  const a = useContext(NoteContext);
  useEffect(()=>{
    a.update()
  })

  // error if context is not loaded
  if (!a) return <p>Loading context...</p>;

  return (
    <h1>My Name Is {a.state.name}</h1>
  );
}

export default Home;
