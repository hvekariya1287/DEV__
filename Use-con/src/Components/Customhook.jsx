import React from 'react'
import useToggle from '../Hooks/useToggle'

function Customhook() {

  const[isVisible , toggleVisible] = useToggle(false);

  return (
    <div className=' flex flex-col justify-center w-80'>
      <button onClick={toggleVisible}>
        {isVisible? 'Hide' : 'Show'}
      </button>
      {isVisible && <div className='p-5'>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident, aut sunt? Illum.</p>
      </div>}
      
    </div>
  )
}

export default Customhook
