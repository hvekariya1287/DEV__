import React from 'react'

function Item({ id, title, note, onDelete, onEdit }) {
  return (
    <div className='flex justify-center'>
      <div className='border-2 m-5 p-7 rounded-2xl bg-slate-200 w-[60%]'>
        <h1 className='text-2xl font-semibold text-slate-800'>Title :</h1>
        <p className='text-lg text-slate-700 pl-10'>{title}</p>
        <h1 className='text-2xl font-semibold text-slate-800'>Note :</h1>
        <p className='text-lg text-slate-700 pl-10'>{note}</p>
        <div className='text-end'>
          <button
            className='border-2 rounded p-2 px-3 hover:bg-gray-400 mr-3'
            onClick={() => onEdit({ id, title, note })}
          >
            Edit
          </button>
          <button
            className='border-2 rounded p-2 px-3 hover:bg-gray-400'
            onClick={() => onDelete(id)}
          >
            X
          </button>
        </div>
      </div>
    </div>
  )
}

export default Item
