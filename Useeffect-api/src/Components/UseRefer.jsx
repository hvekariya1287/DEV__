
// ----------TO GIVE REFERENCE TO INPUT FIELD

// import React, { useRef } from 'react'

// function UseRefer() {

//   const inputref = useRef()

//   return (
//     <div>
//       <input type="text" ref={inputref} />
//       <button onClick={()=>{inputref.current && inputref.current.focus()}}>Focus</button>
//     </div>
//   )
// }

// export default UseRefer



//---------------------------------  Count Renders Without Re-render

// import React, { useEffect, useRef } from 'react'

// function UseRefer() {

//   const rendertime = useRef(0)  

//   useEffect(() => {
//     rendertime.current += 1
//   })

//   return (
//     <div>
//       <h1>State change time :  {rendertime.current} times changed state of page</h1>
//     </div>
//   )
// }

// export default UseRefer


//----------------------------------------  Start / Stop timer without multiple intervals.

// import { useRef, useState } from "react";

// function UseRefer() {
//   const [time, setTime] = useState(0);
//   const intervalRef = useRef(null);

//   const start = () => {
//     if (!intervalRef.current) {
//       intervalRef.current = setInterval(() => {
//         setTime((t) => t + 1);
//       }, 1000);
//     }
//   };

//   const stop = () => {
//     clearInterval(intervalRef.current);
//     intervalRef.current = null;
//   };

//   return (
//     <div>
//       <h1>{time}s</h1>
//       <button onClick={start}>Start</button>
//       <button onClick={stop}>Stop</button>
//     </div>
//   );
// }

// export default UseRefer

//-----------------------------------  Scroll to Section Button click → specific section scroll.
// import { useRef } from "react";

// function UseRefer() {
//   const sectionRef = useRef(null);

//   return (
//     <>
//       <button onClick={() => sectionRef.current.scrollIntoView({ behavior: "smooth" })}>
//         Scroll Down
//       </button>

//       <div style={{ height: "100vh" }}></div>

//       <div ref={sectionRef}>
//         🔥 Target Section
//         Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ratione aliquid illum molestiae consequatur ut odit. Enim optio eos, eveniet laboriosam quaerat delectus obcaecati voluptate vero modi! Blanditiis dolore voluptatibus officiis.
//       </div>

//       <div>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum amet nesciunt repellendus unde possimus optio accusantium mollitia provident animi voluptates? Ipsum cumque quod esse delectus suscipit rerum. Sint, at quidem!</div>
//       <div>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum amet nesciunt repellendus unde possimus optio accusantium mollitia provident animi voluptates? Ipsum cumque quod esse delectus suscipit rerum. Sint, at quidem!</div><div>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cum amet nesciunt repellendus unde possimus optio accusantium mollitia provident animi voluptates? Ipsum cumque quod esse delectus suscipit rerum. Sint, at quidem!</div>
//     </>
//   );
// }

// export default UseRefer



//--------------------------------------  Click Once Button

// import React, { useRef, useState } from "react";

// function ClickOnceButton() {
//   const clicked = useRef(false);
//   const [_, setRender] = useState(false); // force re-render

//   const handleClick = () => {
//     if (clicked.current) return;
//     clicked.current = true;
//     setRender(prev => !prev); // trigger re-render
//     alert("Clicked once!");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">
//       <button
//         onClick={handleClick}
//         className={`px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200
//           ${clicked.current 
//             ? "bg-gray-400 cursor-not-allowed" 
//             : "bg-blue-600 hover:bg-blue-700 shadow-lg"
//           }`}
//       >
//         {clicked.current ? "Clicked!" : "Click Me Once"}
//       </button>
//     </div>
//   );
// }

// export default ClickOnceButton;



//------------ TAKE PREVIOUS VALUE OF STAT

import React, { useEffect, useRef, useState } from 'react'

function UseRefer() {
  const [count, setCount] = useState(0)
  const pre = useRef(0)

  useEffect(() => {
    pre.current = count
  }, [count])

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-900 via-purple-900 to-black px-4">

      {/* Glass Card */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-10 w-full max-w-md text-center text-white">

        {/* Heading */}
        <h1 className="text-4xl font-bold mb-8 tracking-wide">
          useRef Counter
        </h1>

        {/* Counter Display */}
        <div className="space-y-4 mb-8">
          <div className="flex justify-between items-center bg-white/10 rounded-xl px-6 py-4">
            <span className="text-lg text-gray-300">Current Count</span>
            <span className="text-3xl font-bold">{count}</span>
          </div>

          <div className="flex justify-between items-center bg-white/10 rounded-xl px-6 py-4">
            <span className="text-lg text-gray-300">Previous Count</span>
            <span className="text-3xl font-bold text-indigo-400">
              {pre.current}
            </span>
          </div>
        </div>


{/* buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => setCount(count + 1)}
            className="flex-1 py-3 rounded-xl 
               bg-white/15 text-white 
               font-medium text-lg 
               border border-white/20
               hover:bg-white/25 
               active:scale-95
               transition-all duration-200"
          >
            + Increase
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="flex-1 py-3 rounded-xl 
               bg-white/10 text-white 
               font-medium text-lg 
               border border-white/20
               hover:bg-white/20 
               active:scale-95
               transition-all duration-200"
          >
            − Decrease
          </button>
        </div>


        {/* Footer Hint */}
        <p className="mt-8 text-sm text-gray-400">
          Tracking previous state using <span className="text-indigo-400">useRef</span>
        </p>
      </div>
    </div>
  )
}

export default UseRefer

