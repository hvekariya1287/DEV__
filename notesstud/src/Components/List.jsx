import React from 'react'
import Item from './Item'

function List({ items, onDelete, onEdit }) {
  return (
    <div>
      {items.map(item => (
        <Item
          key={item.id}
          id={item.id}
          title={item.title}
          note={item.note}
          onDelete={onDelete}
          onEdit={onEdit} // pass the edit function
        />
      ))}
    </div>
  )
}

export default List
