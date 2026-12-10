import { useState } from "react";
import "./StudentAnalytics.css";

const students = [
  { id: "ECS045", name: "Aarav Sharma", department: "Computer Engineering", marks: 91, attendance: 96, status: "Excellent" },
  { id: "ECS046", name: "Diya Patel", department: "Computer Engineering", marks: 85, attendance: 89, status: "Good" },
  { id: "ECS047", name: "Rohan Mehta", department: "Computer Engineering", marks: 72, attendance: 78, status: "Average" },
  { id: "ECS048", name: "Ananya Shah", department: "Computer Engineering", marks: 94, attendance: 98, status: "Excellent" },
  { id: "ECS049", name: "Vivaan Desai", department: "Computer Engineering", marks: 65, attendance: 71, status: "Needs Attention" },
];

const subjects = [
  { name: "Computer Networks", marks: 82 },
  { name: "Database Management", marks: 91 },
  { name: "Operating Systems", marks: 76 },
  { name: "Software Engineering", marks: 88 },
  { name: "Computer Architecture", marks: 79 },
  { name: "Mathematics", marks: 94 },
];

const attendance = [
  { label: "Present", value: 78, color: "#36d6a0" },
  { label: "Absent", value: 12, color: "#ff647c" },
  { label: "Late", value: 10, color: "#ffbd59" },
];

const semesters = [
  { label: "Sem 1", value: 68 },
  { label: "Sem 2", value: 73 },
  { label: "Sem 3", value: 79 },
  { label: "Sem 4", value: 85 },
];

function StudentAnalytics() {
  const [search, setSearch] = useState("");
  const [semester, setSemester] = useState("Semester 4");

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.id}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const averageMarks = Math.round(
    students.reduce((sum, student) => sum + student.marks, 0) /
      students.length
  );

  return (
    <div className="analytics-page">
      <header className="analytics-header">
        <div>
          <span className="analytics-eyebrow">CAMPUS INTELLIGENCE / REPORTS</span>
          <h1>Student Analytics</h1>
          <p>Understand academic performance and student engagement.</p>
        </div>

        <select
          className="semester-select"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        >
          <option>Semester 4</option>
          <option>Semester 3</option>
          <option>Semester 2</option>
          <option>Semester 1</option>
        </select>
      </header>

      <section className="analytics-stats">
        <div className="analytics-stat-card">
          <span>Total Students</span>
          <h2>2,450</h2>
          <small>Sample data</small>
          <div className="stat-icon blue">♙</div>
        </div>

        <div className="analytics-stat-card">
          <span>Average Performance</span>
          <h2>{averageMarks}%</h2>
          <small>Sample student records</small>
          <div className="stat-icon purple">↗</div>
        </div>

        <div className="analytics-stat-card">
          <span>Average Attendance</span>
          <h2>86.4%</h2>
          <small>Sample data</small>
          <div className="stat-icon green">▦</div>
        </div>

        <div className="analytics-stat-card">
          <span>Students at Risk</span>
          <h2>124</h2>
          <small>Sample data</small>
          <div className="stat-icon orange">!</div>
        </div>
      </section>

      <section className="analytics-chart-grid">
        <div className="analytics-panel performance-panel">
          <div className="panel-heading">
            <div>
              <h2>Subject Performance</h2>
              <p>Average marks across subjects</p>
            </div>
            <span className="panel-tag">ACADEMIC</span>
          </div>

          <div className="subject-bars">
            {subjects.map((subject) => (
              <div className="subject-row" key={subject.name}>
                <div className="subject-label">
                  <span>{subject.name}</span>
                  <strong>{subject.marks}%</strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${subject.marks}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="analytics-panel attendance-panel">
          <div className="panel-heading">
            <div>
              <h2>Attendance Overview</h2>
              <p>Student attendance distribution</p>
            </div>
            <span className="panel-tag">ATTENDANCE</span>
          </div>

          <div className="attendance-content">
            <div className="attendance-donut">
              <div className="donut-inner">
                <strong>78%</strong>
                <span>Present</span>
              </div>
            </div>

            <div className="attendance-legend">
              {attendance.map((item) => (
                <div className="legend-row" key={item.label}>
                  <span
                    className="legend-dot"
                    style={{ background: item.color }}
                  />
                  <span>{item.label}</span>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="analytics-panel trend-panel">
        <div className="panel-heading">
          <div>
            <h2>Academic Progress</h2>
            <p>Average performance across semesters</p>
          </div>
          <span className="panel-tag">PERFORMANCE TREND</span>
        </div>

        <div className="trend-chart">
          {semesters.map((item) => (
            <div className="trend-column" key={item.label}>
              <strong>{item.value}%</strong>
              <div className="trend-bar-area">
                <div
                  className="trend-bar"
                  style={{ height: `${item.value}%` }}
                />
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="analytics-panel student-table-panel">
        <div className="panel-heading">
          <div>
            <h2>Student Performance Records</h2>
            <p>Individual academic performance overview</p>
          </div>

          <input
            className="student-search"
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-scroll">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>DEPARTMENT</th>
                <th>MARKS</th>
                <th>ATTENDANCE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td className="student-name">{student.name}</td>
                  <td>{student.id}</td>
                  <td>{student.department}</td>
                  <td>{student.marks}%</td>
                  <td>{student.attendance}%</td>
                  <td>
                    <span
                      className={`student-status ${
                        student.status === "Excellent"
                          ? "status-excellent"
                          : student.status === "Good"
                          ? "status-good"
                          : student.status === "Average"
                          ? "status-average"
                          : "status-risk"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="no-students">
                    No matching students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="analytics-disclaimer">
        Demo environment · All displayed figures are sample data and are not
        connected to the college database.
      </p>
    </div>
  );
}

export default StudentAnalytics;