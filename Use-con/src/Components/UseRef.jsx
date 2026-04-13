import React, { useRef } from 'react'

function UseRef() {

    const userref = useRef(null)
    const passref = useRef(null)
    
    const handleSubmit = (e)=>{
        e.preventDefault()
        const username = userref.current.value;
        const passWord = passref.current.value;
        console.log('Username : ' ,username)
        console.log('Password : ' ,passWord)
    }

    

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" className='border ml-5' ref={userref}/><br/><br/>
        <label>Password</label>
        <input type="password" className='border ml-5' ref={passref}/>
        <input type="submit" className='border ml-5 p-3' />
      </form>
    </div>
  )
}

export default UseRef
