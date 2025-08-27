import { useState } from "react";

function App() {
 let [counter, setCounter] =useState(15); //setControl is a method which control counter


  //let counter = 5;

  // add value fun
  const addValue = () => {
    // console.log("value added", counter);
    counter = counter + 1;
    setCounter(counter);
  }

  //remove value fun
  const removeValue = ()=>{
    setCounter(counter-1);
    
  }
  return (
    <>
      <h1>Chai or react</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addValue}>Add value</button><br />
      <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
