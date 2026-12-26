
import { useState } from "react";

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !age || !course.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    if (Number(age) < 1 || Number(age) > 120) {
      alert("Please enter a valid age!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: Number(age),
      course: course.trim()
    };

    onAddStudent(newStudent);

    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <div className="form-container">
      <div className="section-title">
        <h2>Add New Student</h2>
        <p>Enter student information below</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Student Age</label>
          <input
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Course Name</label>
          <input
            type="text"
            placeholder="Enter course name"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>

        <button type="submit" className="add-btn">
          + Add Student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
