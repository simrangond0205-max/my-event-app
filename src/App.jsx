
import { useState } from 'react';
import './App.css'
import CounterApp from './assets/Component/CounterApp';

function App() {

  let name = "Simran"
  let count = 0;
  let[ucount , setUcount] = useState(0)

  const handleClick = () =>{
    count++;
    setUcount(ucount+1)
    console.log("button click.....! and count = "+count + " ...ucount=  "+ucount)
    console.log(count) 
  }

  return (
    <>
    <center>


   <h1>Welcome to event state intro Miss....{name}</h1>
   <CounterApp/>
   <button onClick={handleClick}>Click me</button> 
   <h2>Normal Var Count = {count} </h2>
   <h2>Usestate Var Count = {ucount} </h2>
   </center>    
  
    </>
  )
}

export default App
