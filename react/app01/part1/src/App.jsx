const Hello = (props) => {
  console.log(props)
  return (
    <div>
      <p>Hello {props.name} you're {props.age} years old</p>
    </div>
  )
}
const Footer = () => {
  return (
    <div>Greeting app created by <a href='https://github.com/ArmandoPalermoLeon'>Palermin</a></div>
  )
}
const App = () => {
  const name = 'Peter'
  const age = 10
  const friends = [
    { name: 'Marce', age: 4 },
    { name: 'Melendez', age: 19 }
  ]
  return (
    <div>
      <h1>Greetings</h1>
      <Hello name='George' age={26 + 10} />
      <Hello name={name} age={age} />
      <p>{friends[0].name} {friends[0].age}</p>
      <p>{friends[1].name} {friends[1].age}</p>
      <Footer />
    </div>
  )
}

export default App
