// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import NavBar from './Components/NavBar'
// import CountContext from './Context/Context'
// import About from './Components/About'

// function App() {
//   const [count, setCount] = useState(0)

//   return (

//     <CountContext.Provider  value={{count , setCount}}>

//       <>
//         <div>
//           <About/>
//           <a href="https://vite.dev" target="_blank">
//             <img src={viteLogo} className="logo" alt="Vite logo" />
//           </a>
//           <a href="https://react.dev" target="_blank">
//             <img src={reactLogo} className="logo react" alt="React logo" />
//           </a>
//         </div>
//         <h1>Vite + React</h1>
//         <div className="card">
//           <button onClick={() => setCount((count) => count + 1)}>
//             count is {count}
//           </button>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test HMR
//           </p>
//         </div>
//         <p className="read-the-docs">
//           Click on the Vite and React logos to learn more
//         </p>
//       </>
//     </CountContext.Provider>
//   )
// }

// export default App


import React, { useState } from 'react'
import CountContext from './Context/Context'
import NavBar from './Components/NavBar'
import About from './Components/About'
import Contact from './Components/Contact'
import UseMemo from './Components/UseMemo'
import UseRef from './Components/UseRef'
import UseIdForm from './Components/UseIdForm'
import Customhook from './Components/Customhook'


function App() {
  const [count,setCount] = useState(0)
  const [pre,setpre] = useState(null)
  return (
   
    <CountContext.Provider value={{count,setCount,pre,setpre}}>
<div className='flex flex-col gap-5 items-center w-screen'>
      {/* <NavBar/> */}
      {/* <About/> */}
      {/* <Contact/> */}
      {/* <UseMemo/> */}
      {/* <UseRef/> */}
      {/* <UseIdForm/> */}
      {/* <UseIdForm/> */}
      <Customhook/>
</div>

    </CountContext.Provider>

  )
}

export default App
