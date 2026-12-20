function Pass({ name, marks, grade }) {
  return (
    <div style={{
      backgroundColor: "lightgreen",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px"
    }}>
      <h3>Student Name: {name}</h3>
      <p>Marks: {marks}</p>
      <p>Grade: {grade}</p>
      <h3>Result: Pass</h3>
    </div>
  );
}

export default Pass;