import React from "react";
import Card from "./components/Card";
const App = () => {
  //we want to pass obj in props
  let myobj = {
    username:"hitesh",
    age:21
  }
  // we want to pass array in props
  let newArray = [1,2,3,4]
  return (
    <>
    
        <p className="mt-2 text-gray-600 text-sm">
          Explore the beauty of nature through stunning landscapes and peaceful
          surroundings.
        </p>
        
        {/* pass props */}
     <Card username="chai or code" someObj={myobj} arr={newArray} btnText="click me"/>
     <Card username="hitesh" btnText="visit me"/>
    </>
  );
};

export default App;
