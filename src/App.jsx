import ChildComponent1 from "./components/ChildComponent1.jsx";
import {useState} from "react";
import childComponent1 from "./components/ChildComponent1.jsx";

const App = ()=> {

    const[myName,setMyName] = useState('nisal')
    const[count,setCount] = useState('12')

   // console.log(myName)
  return (
    <>
    <h1>React Props</h1>
        <ChildComponent1 myName={myName} count={count}/>
    </>
  )
}
export default App
