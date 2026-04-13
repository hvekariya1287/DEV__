import React, { useState } from 'react'

function InDeNum() {

    const [num, setNum] = useState(0)

    const fun = () => {
        setNum(num - 1)
        if (num <= 0) { setNum(0) }
    };

    return (
        <div className='flex flex-col items-center justify-center h-screen bg-neutral-200'>
            <div className='flex gap-10'>
                <button className='px-2 w-50 h-50 border border-neutral-500 rounded-full text-4xl text-neutral-500 ' onClick={() => { setNum(num + 1) }}> Incre. </button>
                <div className='box px-2 w-50 h-50 border border-neutral-500 rounded-full text-4xl text-neutral-500  flex items-center justify-center'>{num}</div>
                <button className='px-2 w-50 h-50 border border-neutral-500 rounded-full text-4xl text-neutral-500 ' onClick={fun}> Decre. </button>
            </div>
            <button className='my-10 px-75 py-8 border border-neutral-500 rounded-full text-4xl text-neutral-500 ' onClick={() => { setNum(0) }}> Reset </button>
            <style>{` button ,.box{ box-shadow: rgba(0, 0, 0, 0.25) 0px 14px 28px, rgba(0, 0, 0, 0.22) 0px 10px 10px; } `}</style>
        </div>
        
    )


    
}

export default InDeNum
