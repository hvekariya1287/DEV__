// import React, { useEffect, useState } from 'react'

// function App() {

//   const css = {
//     boxShadow: 'rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px',
//   };
//   const css2 = {
//      boxShadow: 'rgba(0, 0, 0, 0.15) 0px 15px 25px, rgba(0, 0, 0, 0.05) 0px 5px 10px'
//   }
//   const [UserID, setUserID] = useState(1);
//   const [data, setdata] = useState(null);

//   useEffect(() => {
//     fetch(`https://jsonplaceholder.typicode.com/todos/${UserID}`)
//       .then(response => response.json())
//       .then(json => setdata(json))
//       .catch(err => console.log(err))
//   }, [UserID]);

//   return (
//     <div className='flex justify-center items-center h-screen'>
//       <div className='w-130 h-130 flex justify-center items-center flex-col' style={css2}>
//         <h1 className='text-6xl'>UseEffect...</h1>
//         <button className='border-2 px-5 py-2 m-5 rounded' onClick={() => { setUserID(UserID + 1) }}>User ID</button>

//         {data && (
//           <div className='p-5 rounded' style={css}>
//             <div className='flex'><h2 className='m-2 text-xl font-semibold'>UserID :</h2> <p className='text-normal pt-3 ml-2 font-medium'>{data.userId}</p></div>
//             <div className='flex'><h2 className='m-2 text-xl font-semibold'>ID :</h2> <p className='text-normal pt-3 ml-2 font-medium'>{data.id}</p></div>
//             <div className='flex'><h2 className='m-2 text-xl font-semibold'>Title :</h2> <p className='text-normal pt-3 ml-2 font-medium w-[250px]'>{data.title}</p></div>
//             <div className='flex'><h2 className='m-2 text-xl font-semibold'>Completed :</h2> <p className='text-normal pt-3 ml-2 font-medium'>{data.completed ? "Yes" : "No"}</p></div>
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }

// export default App

// -------------------------------------- bg change  ------------------------------------------------------------------



// import React, { useState } from 'react';

// function App() {
//   const [bgColor, setBgColor] = useState('#FFFFFF');
//   const [textColor, setTextColor] = useState('black');

//   // Function to generate a random hex color
//   const getRandomColor = () => {
//     const letters = '0123456789ABCDEF';
//     let color = '#';
//     for (let i = 0; i < 6; i++) {
//       color += letters[Math.floor(Math.random() * 16)];
//     }
//     return color;
//   };

//   // Function to determine text color based on brightness (YIQ formula)
//   const getTextColor = (hexColor) => {
//     const color = hexColor.replace('#', '');
//     const r = parseInt(color.substring(0, 2), 16);
//     const g = parseInt(color.substring(2, 4), 16);
//     const b = parseInt(color.substring(4, 6), 16);
//     const yiq = (r * 299 + g * 587 + b * 114) / 1000;
//     return yiq >= 128 ? 'black' : 'white';
//   };

//   // Handle button click
//   const handleClick = () => {
//     const newColor = getRandomColor();
//     const newTextColor = getTextColor(newColor);
//     setBgColor(newColor);
//     setTextColor(newTextColor);
//   };

//   // Inline styles for body and button
//   const bodyStyle = {
//     backgroundColor: bgColor,
//     color: textColor,
//     transition: 'background-color 0.5s, color 0.5s',
//     fontFamily: 'Arial, sans-serif',
//     textAlign: 'center',
//     padding: '50px',
//     minHeight: '100vh',
//   };

//   const buttonStyle = {
//     padding: '15px 25px',
//     fontSize: '16px',
//     cursor: 'pointer',
//     marginTop: '20px',
//     border: 'none',
//     borderRadius: '8px',
//     transition: 'background-color 0.3s, color 0.3s',
//     backgroundColor: textColor,
//     color: bgColor,
//   };

//   return (
//     <div style={bodyStyle} className='flex justify-center items-center flex-col'>
//       <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>Random Color Generator</h1>
//       <button style={buttonStyle} onClick={handleClick}>Generate Color</button>
//       <h2 style={{ marginTop: '30px', fontSize: '24px' }}>{bgColor}</h2>
//     </div>
//   );
// }

// export default App;


// --------------------------------------  clock with bg change  ------------------------------------------------------------------


// import React, { useState, useEffect } from "react";

// function App() {
//   const [time, setTime] = useState("00:00:00");
//   const [bgColor, setBgColor] = useState("#000000");
//   const [textColor, setTextColor] = useState("white");

//   // Function to calculate readable text color using YIQ formula
//   const getTextColor = (hexColor) => {
//     const color = hexColor.replace("#", "");
//     const r = parseInt(color.substring(0, 2), 16);
//     const g = parseInt(color.substring(2, 4), 16);
//     const b = parseInt(color.substring(4, 6), 16);
//     let yiq = (r * 299 + g * 587 + b * 114) / 1000;
//     return yiq >= 128 ? "black" : "white";
//   };

//   // Function to update time and background color
//   const updateClock = () => {
//     const now = new Date();
//     const hours = String(now.getHours()).padStart(2, "0");
//     const minutes = String(now.getMinutes()).padStart(2, "0");
//     const seconds = String(now.getSeconds()).padStart(2, "0");
//     const currentTime = `${hours}:${minutes}:${seconds}`;
//     const colorFromTime = `#${hours}${minutes}${seconds}`;

//     setTime(currentTime);
//     setBgColor(colorFromTime);
//     setTextColor(getTextColor(colorFromTime));
//   };

//   // useEffect to run clock every second
//   useEffect(() => {
//     const interval = setInterval(updateClock, 1000);
//     return () => clearInterval(interval); // cleanup
//   }, []);

//   // Inline styles
//   const bodyStyle = {
//     backgroundColor: bgColor,
//     color: textColor,
//     transition: "background-color 0.5s, color 0.5s",
//     fontFamily: "Arial, sans-serif",
//     textAlign: "center",
//     padding: "50px",
//     minHeight: "100vh",
//   };

//   return (
//     <div style={bodyStyle}>
//       <h1 style={{ fontSize: "60px", marginBottom: "20px" }}>{time}</h1>
//       <h2 style={{ fontSize: "30px" }}>{bgColor}</h2>
//     </div>
//   );
// }

// export default App;



import React from 'react'
import Pages from './Components/Pages'
import UseRefer from './Components/UseRefer'

function App() {
  return (
    <div>
      {/* <Pages/> */}
      <UseRefer/>
    </div>
  )
}

export default App
