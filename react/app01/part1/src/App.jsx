const App = () => {
  console.log('Hello from component')
  const now = new Date()
  const a = 10
  const b = 20
  console.log(now, a + b)
  return (
    <div>
      <p>Hello world, oit is {now.toString()}</p>
      <p>Hello world</p>
      <p>{a} plus {b} is {a + b}</p>
    </div>
  )
}

export default App
