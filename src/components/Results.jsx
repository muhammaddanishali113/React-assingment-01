import Pass from "./Pass.jsx";
import Fail from "./Fails.jsx";

function Results({ student }) {

  const { name, marks } = student;

  let grade;

  if (marks > 90 && marks < 100) {
    grade = "A+";
  } 
  else if (marks > 80) {
    grade = "A";
  } 
  else if (marks > 70) {
    grade = "B";
  } 
  else if (marks > 60) {
    grade = "C";
  } 
  else if (marks > 50) {
    grade = "C";
  } 
  else {
    grade = "D";
  }

  return (
    <div>
      {marks > 50 ? (
        <Pass
          name={name}
          marks={marks}
          grade={grade}
        />
      ) : (
        <Fail
          name={name}
          marks={marks}
          grade={grade}
        />
      )}
    </div>
  );
}

export default Results;
