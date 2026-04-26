import { useState } from 'react'
function Counter() {
  const [number, setNumber] = useState(0);
  return (
    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setNumber(number + 1);
        setNumber(number + 1);
        setNumber(number + 1);
      }}>+3</button>
    </>
  );
}
//This will not work, react prepares to change number to 1 on the next render, but when you execute 
//the second setnumber, you're still working with 0, so 0+1 would also equal 1 
//In he renders event hanlder, numbr is always 0, so you set the state to 1 three times
//

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setCount(number + 5);
        alert(number);
      }}>+5</button>
    </>
  );
}

// we can make the same stuff with a timer, so that it prints the value after certain time 

function TimerCounter() {
  const [num, setNum] = useState(0);
  return (
    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setNum(number + 5);
        setTimeout(() => {
          alert(number);
        }, 3000);
      }}>+5</button>
    </>
  );
}
