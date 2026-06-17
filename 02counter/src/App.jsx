import { useState } from "react"
function App() {
  
  let [counter, setCounter] = useState(15);
    let [msg, setMsg] = useState("");
    const addValue = () => {
      if(counter<20) {
        
        setCounter(counter+1);
        if(msg!="" ) {
          setMsg("");
        }
      }
      else {
        setMsg("counter is  become more than 20");
      }
    }

    const removeValue = () => {
      if(counter>0) {
        setCounter(counter-1);
        if(msg!="" ) {
          setMsg("");
        }
      } else {
        setMsg("value is become negative ");
      }
    }
  return (
    <>
    <h1>chai aur react</h1>
    <h2>counter value : {counter}</h2>
    <button onClick={addValue}> add value: {counter}</button>
    <br/>
    <button onClick={removeValue}> remove value: {counter}</button>
    <div>{msg}</div>
    <h2>footer : {counter}</h2>

    </>
  )
}
export default App