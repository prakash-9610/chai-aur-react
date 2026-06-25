import { useState, useCallback, useEffect, useRef} from 'react'


function App() {
  let [length, setLength] = useState(8)
  let [number, setNumber] = useState(false)
  let [charactor, setChar] = useState(false)
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number) str+="0123456789";
    if(charactor) str+="~!@#$%^&*()_+";
    for(let i =0;i<=length;i++) {
      let char = Math.floor(Math.random()*str.length)
      pass+=str.charAt(char);
    }
    setPassword(pass)

  }, [length, charactor,number, setPassword])

const copyToClipBoard = useCallback(() =>{
  passwordRef.current?.select()
  passwordRef.current?.setSelectionRange(0,999);
  window.navigator.clipboard.writeText(password);
}, [password])
  useEffect(()=>{passwordGenerator()}, [length, number, charactor])


  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700'>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" 
        value ={password}
        ref = {passwordRef}
        className='outline-none w-full py-1 px-3 bg-black mt-3 rounded-l-lg'
        placeholder='paswword'
        readOnly
        />
        <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 mt-3 rounded-r-lg' onClick={copyToClipBoard}>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range"
          min = {8} max = {100} value = {length} className='cursor-pointer' onChange={(e)=> {setLength(e.target.value)}} />
          <label> Length : {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
          type="checkbox"
          defaultChecked={number}
          id="numberInput"
          onChange={() => {
              setNumber((prev) => !prev);
          }}
      />
          <label >Number</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input
              type="checkbox"
              defaultChecked={charactor}
              id="characterInput"
              onChange={() => {
                  setChar((prev) => !prev )
              }}
          />
          <label >charactor</label>
        </div>
      </div>
    </div>
    </> 
  )
}

export default App
