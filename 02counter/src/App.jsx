// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {

//   let [counter, setCounter] = useState(15);
  
//   const addvalue = () => {
//     console.log("clicked", counter);
//     if (counter < 20) {
//       counter = counter + 1;
//       document.getElementById('result').innerHTML=""
//     } 
//     else {
//       document.getElementById('result').innerHTML="the value of counter is more than 20"
//     }
//     setCounter(counter);
//   }

//   const removeValue = () => {
//     console.log("clicked", counter);
    
//     if (counter > 0) {
//       counter = counter - 1;
//       document.getElementById('result').innerHTML=""
//     }
//     else {
//       document.getElementById('result').innerHTML="the value of counter is negative"
//     }
//     setCounter(counter);
//   }


//   return (
//     <>
//       <h1>chai aur react</h1>
//       <h2>counter value: {counter}</h2>
//       <button onClick={addvalue}>add value{counter}</button>
//       <br/>
//       <button onClick={removeValue}>
//         Remove value{counter}
//       </button>
//       <div id='result'></div>
//       <p>footer: {counter}</p>
     
//     </>
//   )
// }

// export default App



import { useState } from 'react'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15);
  const [message, setMessage] = useState("");

  const addValue = () => {
    if (counter < 20) {
      setCounter(prev => prev + 1);
      setMessage("");
    } else {
      setMessage("The value of counter is more than 20");
    }
  };

  const removeValue = () => {
    if (counter > 0) {
      setCounter(prev => prev - 1);
      setMessage("");
    } else {
      setMessage("The value of counter is negative");
    }
  };

  return (
    <>
      <h1>chai aur react</h1>
      <h2>counter value: {counter}</h2>

      <button onClick={addValue}>Add value</button>
      <br />

      <button onClick={removeValue}>Remove value</button>

      <div>{message}</div>

      <p>footer: {counter}</p>
    </>
  );
}

export default App;
