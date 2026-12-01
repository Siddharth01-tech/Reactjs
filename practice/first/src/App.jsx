import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(0)

  let message ="";
  const addcount = ()=>{
    if(count<20){
    console.log("value add " , {count});
    count =count+1;
    setCount(count)
  }
  else{
    message = "we donot reach above 20"
  }
  }
  const removecount = ()=>{
    if(count>0){
      console.log("value add " , {count});
    count =count-1;
    setCount(count)
    }else{
      message= "we dont reach below 0"
    } 
  }
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <div className='counter'> count is {count}</div>
        <button
          type="button"
          className="counter"
          onClick={addcount}
        >
          addCount is {count}
        </button>
        <button className="counter" onClick={removecount}>
          reomve is {count}
        </button>
        <p>message : {message}</p>
      </section>
    </>
  )
}

export default App
