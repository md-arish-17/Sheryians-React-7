import React, { useState } from 'react'
import "./UseState.css"

const UseState = () => {

  const [score, setScore] = useState(10)
//   function handler()
//   {
//     setScore(200)
//   }
  return (
    <div className='wrapper'>
        {score}
       <div>
       <button onClick={()=>{setScore((prev)=>prev+1)}}>Click</button>
        </div> 
    </div>
  )
}

export default UseState