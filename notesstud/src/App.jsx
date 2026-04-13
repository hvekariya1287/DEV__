import React, { useState } from 'react'
import Input from './Components/Input'
import List from './Components/List'

function App() {
  const [items, setItems] = useState([]);
  const [editItem, setEditItem] = useState(null); // new state for editing

  const addItem = (data) => {
    if (editItem) {
      // Update existing item
      setItems(items.map(item => item.id === editItem.id ? { ...item, ...data } : item));
      setEditItem(null); // clear edit state
    } else {
      // Add new item
      setItems([...items, { ...data, id: Date.now() }]);
    }
  }

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const startEdit = (item) => {
    setEditItem(item);
  }

  return (
    <div className='pb-40'>
      <Input onAdd={addItem} editItem={editItem} />
      <List items={items} onDelete={deleteItem} onEdit={startEdit} />
    </div>
  )
}

export default App



// import React from 'react'
// import InDeNum from './Components/InDeNum'

// function App() {
//   return (
//     <div>
//       <InDeNum/>
//     </div>
//   )
// }

// export default App
