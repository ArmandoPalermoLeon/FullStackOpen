const Hello = (props) => {
  const bornYear = () => {
    const yearNow = new Date().getFullYear()
    return yearNow - props.age
  }
  return (
    <div>
      <p>Hello {props.name} you're {props.age} years old</p>
      <p>So you were probablu born in {bornYear()}</p>
    </div>
  )
}

const Footer = () => {
  return (
    <div>Greeting app created by <a href='https://github.com/ArmandoPalermoLeon'>Palermin</a></div>
  )
}

const Image = () => {
  return (
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/960px-Albert_Einstein_Head.jpg?_=20141125195928"
      alt="Einstein"
    />
  )
}



const App = () => {
  const name = 'Peter'
  const age = 10
  const friends = [
    { name: 'Marce', age: 4 },
    { name: 'Melendez', age: 19 }
  ]
  console.log("Hello from react")
  return (
    <div class="text-amber-100 bg-blue-950">
      <h1>Greetings</h1>
      <Hello name='George' age={26 + 10} />
      <Hello name={name} age={age} />
      <p>{friends[0].name} {friends[0].age}</p>
      <p>{friends[1].name} {friends[1].age}</p>
      <Image />
      <Footer />
    </div>
  )
}

export default App
