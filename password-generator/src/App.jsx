import { useState,useCallback,useEffect,useRef} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function App() {
  const [length, setlength] = useState(0)
  const [numberallow,setnumberallow] = useState(false);
  const [charAllow,setcharallow] = useState(false);
  const [password,setpassword]=useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberallow) str += "0123456789"
    if (charAllow) str += "!@#$%^& *-_ +=[]{}~'"
    for(let i=1;i<length;i++){
      let char = Math.floor(Math.random()*str.length+1)
      pass = pass+str.charAt(char)
    }
    setpassword(pass)
  },[length,numberallow,charAllow,setpassword])

  const copypasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,101);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberallow, charAllow, passwordGenerator])

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 m-8 text-orange-500 bg-gray-700">
        <h1 className='text-white text-center text-4xl m-3 p-4'>password-Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white"><input type="text" value={password} className='outline-none w-full py-1 px-3' placeholder='password' readOnly ref={passwordRef}/>
        <button onClick={copypasswordToClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className='flex items-center gap-x-1'>
            <input type="range" min={6} max={100} value={length} className='curson-pointer' onChange={(e)=> {setlength(e.target.value)}}/>
            <label>Length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type='checkbox' defaultChecked={numberallow} id='numberinput' onChange={()=> {setnumberallow((prev)=>!prev);}}/>
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type='checkbox' defaultChecked={charAllow} id='numberinput' onChange={()=> {setcharallow((prev)=>!prev);}}/>
            <label htmlFor="numberInput">Characters</label>
          </div>
        </div>
        <div className="p-3 bg-gray-700"></div>
      </div>
    </>
  )
}

export default App
