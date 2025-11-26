import { useState } from 'react'


const Count = () => {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>Count:{count}</div>
      <button onClick={increment}>setCount(count+1)</button>
      <button onClick={decrement}>setCount(count-1)</button>    
      <button onClick={reset}>setCount(0)</button>
    </> 
  )
}

export default Count


