// import React from 'react'

// function Contact() {
//   return (
//     <div>
//       <h1 className='p-10'>CONTACTS...</h1>
//     </div>
//   )
// }

// export default Contact


import React, { useContext } from 'react'
import CountContext from '../Context/Context'

function Contact() {
  
     const { count } = useContext(CountContext)

    return (
        <div>
            <p>Contact Counter : {count}</p>
        </div>
    )

}

export default Contact
