import { useMemo, useState } from "react";
import "./Attendance.css";

const initialRecords = [
  { id: 1, name: "Aarav Sharma", roll: "ECS-001", department: "Computer Engineering", present: true, percentage: 96 },
  { id: 2, name: "Ananya Patel", roll: "ECS-002", department: "Computer Engineering", present: true, percentage: 91 },
  { id: 3, name: "Kabir Shah", roll: "ECS-005", department: "Computer Engineering", present: false, percentage: 68 },
  { id: 4, name: "Omkar Jadhav", roll: "ECS-020", department: "Computer Engineering", present: true, percentage: 84 },
  { id: 5, name: "Riya Desai", roll: "IT-014", department: "Information Technology", present: false, percentage: 72 },
  { id: 6, name: "Vivaan Mehta", roll: "IT-018", department: "Information Technology", present: true, percentage: 89 },
  { id: 7, name: "Sara Khan", roll: "ENTC-011", department: "Electronics", present: true, percentage: 94 },
  { id: 8, name: "Ishaan Patil", roll: "ME-009", department: "Mechanical Engineering", present: false, percentage: 61 }
];

export default function Attendance() {
  const [records, setRecords] = useState(initialRecords);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => records.filter(student => {
    const query = search.toLowerCase();
    const matchesSearch =
      student.name.toLowerCase().includes(query) ||
      student.roll.toLowerCase().includes(query);
    const matchesDepartment =
      department === "All Departments" || student.department === department;
    const matchesStatus =
      filter === "All" ||
      (filter === "Present" && student.present) ||
      (filter === "Absent" && !student.present) ||
      (filter === "Low Attendance" && student.percentage < 75);

    return matchesSearch && matchesDepartment && matchesStatus;
  }), [records, search, department, filter]);

  const present = records.filter(student => student.present).length;
  const absent = records.length - present;
  const percentage = records.length
    ? Math.round((present / records.length) * 100)
    : 0;
  const lowAttendance = records.filter(student => student.percentage < 75).length;

  function toggleAttendance(id) {
    setRecords(current => current.map(student =>
      student.id === id
        ? { ...student, present: !student.present }
        : student
    ));
  }

  function markAllPresent() {
    setRecords(current => current.map(student => ({ ...student, present: true })));
  }

  return (
    <div className="attendance-page">
      <section className="attendance-hero">
        <div>
          <span className="attendance-eyebrow">CAMPUSOS / ACADEMIC INTELLIGENCE</span>
          <h1>Attendance <span>Command Centre</span></h1>
          <p>Monitor participation, manage daily records and identify attendance risks.</p>
          <div className="attendance-tags">
            <span>◉ Daily monitoring</span>
            <span>✦ Demo environment</span>
          </div>
        </div>
        <div className="attendance-hero-icon">◷</div>
      </section>

      <section className="attendance-stats">
        <article className="attendance-stat">
          <span>◉</span>
          <small>TOTAL STUDENTS</small>
          <strong>{records.length}</strong>
          <p>In this demo register</p>
        </article>
        <article className="attendance-stat">
          <span>✓</span>
          <small>PRESENT TODAY</small>
          <strong>{present}</strong>
          <p>Marked present</p>
        </article>
        <article className="attendance-stat">
          <span>×</span>
          <small>ABSENT TODAY</small>
          <strong>{absent}</strong>
          <p>Marked absent</p>
        </article>
        <article className="attendance-stat">
          <span>!</span>
          <small>LOW ATTENDANCE</small>
          <strong>{lowAttendance}</strong>
          <p>Below 75% overall</p>
        </article>
      </section>

      <section className="attendance-overview">
        <div>
          <span className="attendance-eyebrow">TODAY'S ATTENDANCE RATE</span>
          <h2>{percentage}%</h2>
          <p>{present} of {records.length} students are present in this demo register.</p>
        </div>
        <div className="attendance-progress">
          <div style={{ width: `${percentage}%` }} />
        </div>
      </section>

      <section className="attendance-directory">
        <div className="attendance-section-heading">
          <div>
            <span className="attendance-eyebrow">STUDENT REGISTER</span>
            <h2>Daily attendance</h2>
            <p>Update and review student attendance records.</p>
          </div>
          <button className="attendance-mark-all" onClick={markAllPresent}>
            ✓ Mark all present
          </button>
        </div>

        <div className="attendance-filters">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by student name or roll number..."
          />
          <select value={department} onChange={e => setDepartment(e.target.value)}>
            <option>All Departments</option>
            <option>Computer Engineering</option>
            <option>Information Technology</option>
            <option>Electronics</option>
            <option>Mechanical Engineering</option>
          </select>
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Present</option>
            <option>Absent</option>
            <option>Low Attendance</option>
          </select>
        </div>

        <div className="attendance-table-wrap">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>ROLL NUMBER</th>
                <th>DEPARTMENT</th>
                <th>OVERALL ATTENDANCE</th>
                <th>TODAY</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(student => (
                <tr key={student.id}>
                  <td><strong>{student.name}</strong></td>
                  <td>{student.roll}</td>
                  <td>{student.department}</td>
                  <td>
                    <div className="attendance-percent">
                      <span>{student.percentage}%</span>
                      <div><i style={{ width: `${student.percentage}%` }} /></div>
                    </div>
                  </td>
                  <td>
                    <span className={`attendance-status ${student.present ? "present" : "absent"}`}>
                      {student.present ? "Present" : "Absent"}
                    </span>
                  </td>
                  <td>
                    <button
                      className="attendance-toggle"
                      onClick={() => toggleAttendance(student.id)}
                    >
                      Mark {student.present ? "Absent" : "Present"}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="6" className="attendance-empty">No matching students found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="attendance-footer">
          Showing {filtered.length} of {records.length} demo student records.
        </p>
      </section>
    </div>
  );
}