const App = () => {
  const course = "Introduction to React"
  const part1 = 'Fundamentals of React'
  const excercises = 10
  const part2 = 'Pepe rancio'
  const excercises2 = 10

  return (
    <div>
      <h1>{course}</h1>
      <h2>{part1}, {excercises}</h2>
      <p>The sum of the excercises is: {excercises + excercises2}</p>
    </div>
  )
}

export default App

