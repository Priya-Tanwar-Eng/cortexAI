import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, googleProvider } from '../utils/firebase'
import { api } from '../utils/axios'

const App = () => {

  const handleLogin = async(token)=>{
    try { 
      const {data} = await api.post("/auth/login", {token})
      console.log(data)
    } catch (error) {
      console.log(error)
    }
  }
const googleLogin = async () => {
  try {
    const data = await signInWithPopup(auth, googleProvider);
    const token = await data.user.getIdToken()
    console.log(token)
    await handleLogin(token)

  } catch (error) {
    console.log(error.code);
    console.log(error.message);
  }
};


  return (
    <div className='w-full h-screen bg-black flex items-center justify-center'>
      <button className='w-50 h-24 bg-white' onClick={googleLogin}>
        continue with google
      </button>
    </div>
  )
}

export default App