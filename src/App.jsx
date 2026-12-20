import Result from "./components/Results";
import "./App.css";

function App() {

  const students = [
    {
      id: 1,
      name: "Ali",
      marks: 99
    },
    {
      id: 2,
      name: "Ahmed",
      marks: 80
    },
    {
      id: 3,
      name: "Usman",
      marks: 69
    },
    {
      id: 4,
      name: "Hamza",
      marks: 60
    },
    {
      id: 5,
      name: "Bilal",
      marks: 45
    },
    {
      id: 6,
      name: "Hassan",
      marks: 40
    }
  ];

  return (
    <>

      <h1 className="h1">
        Students Result File
      </h1>

      {students.map((student) => (
        <div key={student.id}>
<hr />
          <Result student={student} />

          <hr />

        </div>
      ))}

    </>
  );
}

export default App;
