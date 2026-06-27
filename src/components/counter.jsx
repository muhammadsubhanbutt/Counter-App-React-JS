
import React from 'react'
import { useState ,useEffect} from 'react'

function Counter() {
    
     const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('count');
    return savedCount ? JSON.parse(savedCount) : 0; 
  });
 const increment=()=> setCount(count+1);
 const decrement=()=> setCount(count-1);
 const reset=()=> setCount(0);
    
 useEffect(() => {
    // console.log(count)
    localStorage.setItem('count', JSON.stringify(count));
  }, [count]); // Dependency array tracks 'count'

  return (
    <>
    <div className="container">
        <h2>Counter</h2>
        <div className="cnt">
        {count}
        </div>
    <div className="btnContainer">
        <button onClick={increment} style={{ backgroundColor:'lightGreen' }}>Increment</button>
        <button onClick={reset} style={{ backgroundColor:'lightPink' }}>Reset</button>
        <button onClick={decrement} style={{ backgroundColor:'hotPink' }}>Decrement</button>
    </div>
    <h3 style={{ color : (count>=0)? 'green':'red' }}>
         {count>=0 ?" Counter is Positive":" Counter is Negative"}
    </h3>
    </div>

    </>
  )
}

export default Counter