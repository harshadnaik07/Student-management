
import StudentCard from "./StudentCard";

function StudentList({ students, onDeleteStudent }) {
  return (
    <div className="student-list">

      <div className="section-heading">
        <div>
          <h2>Student Records</h2>
          <p>View and manage all student information</p>
        </div>

        <span className="student-count">
          {students.length}{" "}
          {students.length === 1 ? "Student" : "Students"}
        </span>
      </div>

      {students.length === 0 ? (
        <p className="empty-message">
          No students found. Add your first student!
        </p>
      ) : (
        <>
          <div className="table-header">
            <span>Student Name</span>
            <span>Age</span>
            <span>Course</span>
            <span>Action</span>
          </div>

          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={onDeleteStudent}
            />
          ))}
        </>
      )}

    </div>
  );
}

export default StudentList;
