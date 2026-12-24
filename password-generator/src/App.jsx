import { useState,useCallback} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function App() {
  const [length, setlength] = useState(0)
  const [numberallow,setnumberallow] = useState(false);
  const [charAllow,setcharallow] = useState(false);
  const [password,setpassword]=useState("");

  const passwordGenerator = useCallback(()=>{
    let pass=""
    let str=""
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberallow) str += "0123456789"
    if (charAllow) str += "!@#$%^& *-_ +=[]{}~'"
    for(let i=1;i<array.length;i++){
      let char = Math.floor(Math.random()*str.length+1)
      pass =str.charAt(char)
    }
    setpassword(pass)
  },[length,numberallow,charAllow,setpassword])
  

  return (
    <>
      
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-800 text-orange-500'>
        <h1 className='text-white text-center'>password-Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb -4 text-white'><input type="text" value={password} className='outline-none w-full py-1 px-3' placeholder='password' readOnly/></div>
      </div>
    </>
  )
}

export default App
