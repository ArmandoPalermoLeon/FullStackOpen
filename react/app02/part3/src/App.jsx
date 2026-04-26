import { useState } from 'react'


function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
      alt="Katherine Johnson"
    />
  );
}

const Gallery = () => {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}

const Congrats = () => {
  return (
    <div>
      <p>Congrats, you can read this!</p>
    </div>
  )
}
function AlertButton({ message, children }) {
  return (
    <button onClick={() => alert(message)}>
      {children}
    </button>
  );
}



const App = () => {
  const [counter, setCounter] = useState(0)
  setTimeout(
    () => setCounter(counter + 1),
    1000
  )
  console.log('rendering...', counter)
  return (
    <div>
      <Congrats />
      <div>{counter}</div>
      <button onClick={() => {
        alert('You clicked me!');
      }}></button>
      <br />
      <AlertButton message="Pop up alert">This is a new button</AlertButton>
    </div>

  )
}
export default App
