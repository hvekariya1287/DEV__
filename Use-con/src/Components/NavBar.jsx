// import React, { useContext } from 'react'
// import About from './About'
// import CountContext from '../Context/Context'

// function NavBar() {

//     const {count} = useContext(CountContext)

//     return (
//         <div>
//             <button>Here...Counter is : {count}</button>
//             {/* <About /> */}
//         </div>
//     )
// }

// export default NavBar


import React, { useContext } from 'react'
import CountContext from '../Context/Context'

function NavBar() {

    const {count, setCount,pre, setpre} = useContext(CountContext)
    const handlereset = ()=>{
        setpre(count)
        setCount(0)
    }

    const handleundo = ()=>{
        if (pre !== null){
            setCount(pre)
            setpre(null)
        }
    }

  return (
    <>
    <div className='flex gap-5 items-center justify-center'>
      <button
      onClick={()=>{setCount(count + 1)}}
      >Add</button>
     
      <button
      onClick={handlereset}   
      >RESET</button>

      <button disabled = {pre === null}
      onClick={handleundo}   
      >UNDO</button>
  
    </div>
      <p>NavBar Counter : {count}</p>
    </>
  )
}

export default NavBar
