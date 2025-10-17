
function Student(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Course: {props.course}</p>
      <p>Is Student: {props.isStudent ? "Yes" : "No"}</p>
    </div>
  )
}
export default Student