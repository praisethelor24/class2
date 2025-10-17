import Card from "./Card.jsx"
import Button from "./Button.jsx"
import Student from "./Student.jsx"

function App() {
  return (
    <>
    <Card />
    <Card />
    <Card />
    <Card />
    <Student name="Alice" age={20} course="Computer Science" isStudent={true}/>
    <Button />
    </>
  )
}

export default App
