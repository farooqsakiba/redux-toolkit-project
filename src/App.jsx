import React from 'react'
import Navbar from './component/Navbar'
import UserDetails from './component/UserDetails'
import Counter from './component/Counter'
import ThunkComponent from './component/ThunkComponent'

function App() {

  return (
    <>
      < Navbar />
           <h1>Redux toolkit</h1>
      <UserDetails />
      <Counter />
      <ThunkComponent />

    </>
  )
}

export default App
