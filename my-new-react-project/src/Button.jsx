
function Button() {

  const styles = {
    backgroundColor: 'hsl(200, 100%, 50%)', /* Green */
    border: 'none',
    color: 'white',
    padding: '10px 20px',
    textAlign: 'center',
    textAecoration: 'none',
    display: 'inline-block',
    fontSize: '16px',
    margin: '10px auto',
    cursor: 'pointer',
    borderRadius: '5px',
}

  return (
    <button style={styles}>Click Me</button>
  );
}
export default Button