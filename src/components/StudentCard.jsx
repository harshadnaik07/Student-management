
function StudentCard({ student, onDelete }) {
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="student-card">
      <div className="student-name">
        <div className="student-avatar">
          {initials}
        </div>

        <h4>{student.name}</h4>
      </div>

      <span>{student.age}</span>

      <span className="course-badge">
        {student.course}
      </span>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default StudentCard;
