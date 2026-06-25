import React, {useState, useContext} from   'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username, setUsername ]= useState('')
    const [password, setPassword] = useState('')
    const {setUser} = useContext(UserContext)
    const handleSubmit = (e) =>{
        e.preventDefault()
        setUser({username, password})

    }

    return (
    <div>
      <h2>Login</h2>
      <input type="text" 
      className='bg-color-gray-300 border-2 border-color-gray-400'
      value = {username}
      onChange={(e) => setUsername(e.target.value)} placeholder='username'/>
      <br/>
      <br />
      <input type="text" 
      className='bg-gray-300 border-2 border-color-gray-400'
      value = {password}
      onChange={(e) => setPassword(e.target.value)} placeholder='password' className='bg-color-gray-300 border-2 border-color-gray-400'/>
      <br />
      <br />
      <button onClick={handleSubmit} className='bg-color-blue-500 text-black px-4 py-2 rounded border border-color-blue-500'>Submit</button>
    </div>
  )
}

export default Login
