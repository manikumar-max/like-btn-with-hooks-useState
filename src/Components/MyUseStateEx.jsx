import React, { useState } from 'react'

export default function MyUseStateEx() {
    let [count,setCount] = useState(0)
    let increment = ()=>{
        setCount(count+1)
    }
    let decrement = ()=>{
        if(count > 0){
            setCount(count-1)
        }
    }
    let reset = ()=>{
        setCount(0)
    }
  return (
    <div>
       <h1>Count : {count}</h1>
       <button onClick={increment}>Increment</button>
       <button onClick={decrement}>Decrement</button>
       <button onClick={reset}>Reset</button>
    </div>
  )
}
