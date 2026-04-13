// import React, { useMemo, useState } from 'react'

// function UseMemo() {

//   const [count, setCount] = useState(0)

//   const handleclick = () => { setCount(count + 1) }

//   const largecalc = (num) => {
//     for(let i=0 ; i<100000 ; i++){
//       num *= 2;
//     }
//     return num;
//   }

//   const largecalcmemo = useMemo(()=>{
//      return largecalc(count) 
//   },[count])

//   return (
//     <div className='flex gap-5 text-3xl items-center justify-center'>
//       <div className='mx-5 my-3 '>
//         count :  {count}
//       </div>
//       <div className='mx-5 my-3 '>
//         calc :  {largecalcmemo}
//       </div>

//       <button onClick={handleclick}>Increase</button>
//     </div>
//   )
// }

// export default UseMemo


import React, { useMemo, useState } from 'react'

function UseMemo() {

  const [c, setc] = useState(0)

  const handleclick = () => {
    setc(c + 1);
  }

  const lc = (n) => {
    for (let i = 0; i < 1000000; i++) {
      n*=2;
    }
    return n;
  }

  const lcm = useMemo(() => {
    return lc(c);
  }, [c])

  return (
    <>
      <div>count : {c}</div>
      <div>calculation : {lcm}</div>
      <button onClick={handleclick}>Increase</button>
    </>
  )
}

export default UseMemo



/* 5. Shape Manipulation

Reshaping arrays (reshape)
Flattening arrays (ravel, flatten)
Transpose (T)
Expanding and squeezing dimensions
expand_dims
squeeze

6. Joining and Splitting Arrays

Joining arrays
concatenate
vstack, hstack
Splitting arrays
split
hsplit, vsplit    */
