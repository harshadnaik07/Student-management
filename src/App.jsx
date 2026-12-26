
import { useState } from "react";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul Patil",
      age: 21,
      course: "Computer Science"
    },
    {
      id: 2,
      name: "Priya Sharma",
      age: 20,
      course: "Information Technology"
    }
  ]);

  // Add Student
  const addStudent = (newStudent) => {
    setStudents((prevStudents) => [
      ...prevStudents,
      newStudent
    ]);
  };

  // Delete Student
  const deleteStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter(
        (student) => student.id !== id
      )
    );
  };

  return (
    <div className="app">

      <header className="header">
        <div className="header-content">
          <div className="logo-box">SM</div>

          <div>
            <h1>Student Management System</h1>
            <p>Manage your student records easily</p>
          </div>
        </div>
      </header>

      <main className="container">

        <div className="welcome-section">
          <h2>Dashboard</h2>
          <p>Welcome! Manage your students from here.</p>
        </div>

        {/* Total Students */}
        <div className="dashboard">
          <div className="total-box">
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>

            <div className="total-icon">
              S
            </div>
          </div>
        </div>

        {/* Add Student Form */}
        <div className="content-grid">

  <StudentForm onAddStudent={addStudent} />

  <StudentList
    students={students}
    onDeleteStudent={deleteStudent}
  />

</div>

      </main>

      <footer>
        <p>Student Management System | Built with React.js</p>
      </footer>

    </div>
  );
}

export default App;
