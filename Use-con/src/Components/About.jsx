// import React from 'react'
// import Contact from './Contact'
// import NavBar from './NavBar'

// function About() {
//     return (
//         <div>
//             <NavBar />
//         </div>
//     )
// }

// export default About


import React, { useContext } from 'react'
import CountContext from '../Context/Context'

function About() {

    const { count } = useContext(CountContext)

    return (
        <div>
            <p>About Counter : {count}</p>
        </div>
    )
}

export default About
