function Fails({ name, marks, grade }) {
  return (
    <div style={{
      backgroundColor: "lightpink",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px"
    }}>
      <h3>Student Name: {name}</h3>
      <p>Marks: {marks}</p>
      <p>Grade: {grade}</p>
      <h3>Result: Fail</h3>
    </div>
  );
}

export default Fails;