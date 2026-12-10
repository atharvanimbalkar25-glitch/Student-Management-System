import { useMemo, useState } from "react";
import "./Academics.css";

const initialCourses = [
  { id: 1, code: "ECS301", name: "Data Structures", department: "Computer Engineering", semester: "Semester 3", credits: 4, faculty: "Dr. Ananya Mehta", students: 68 },
  { id: 2, code: "ECS302", name: "Database Management Systems", department: "Computer Engineering", semester: "Semester 3", credits: 4, faculty: "Dr. Sneha Kulkarni", students: 64 },
  { id: 3, code: "ECS401", name: "Web Development", department: "Computer Engineering", semester: "Semester 4", credits: 3, faculty: "Prof. Rahul Desai", students: 72 },
  { id: 4, code: "IT301", name: "Computer Networks", department: "Information Technology", semester: "Semester 3", credits: 4, faculty: "Prof. Rahul Desai", students: 58 },
  { id: 5, code: "EC301", name: "Digital Electronics", department: "Electronics", semester: "Semester 3", credits: 3, faculty: "Prof. Arjun Shah", students: 55 }
];

const emptyForm = {
  code: "",
  name: "",
  department: "Computer Engineering",
  semester: "Semester 3",
  credits: 3,
  faculty: "",
  students: 0
};

const departments = [
  "Computer Engineering",
  "Information Technology",
  "Electronics",
  "Mechanical Engineering",
  "Civil Engineering"
];

const timetable = [
  { time: "09:00 – 10:00", Monday: "Data Structures", Tuesday: "Computer Networks", Wednesday: "DBMS", Thursday: "Web Development", Friday: "Mathematics" },
  { time: "10:00 – 11:00", Monday: "DBMS", Tuesday: "Data Structures", Wednesday: "Web Development", Thursday: "Computer Networks", Friday: "DBMS" },
  { time: "11:15 – 12:15", Monday: "Mathematics", Tuesday: "DBMS", Wednesday: "Computer Networks", Thursday: "Data Structures", Friday: "Web Development" },
  { time: "01:00 – 02:00", Monday: "Practical Lab", Tuesday: "Practical Lab", Wednesday: "Library", Thursday: "Practical Lab", Friday: "Project Work" },
  { time: "02:00 – 03:00", Monday: "Project Work", Tuesday: "Seminar", Wednesday: "Practical Lab", Thursday: "Library", Friday: "Mentoring" }
];

export default function Academics() {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState("");
  const [semester, setSemester] = useState("All Semesters");
  const [activeTab, setActiveTab] = useState("Courses");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredCourses = useMemo(() => courses.filter(course => {
    const query = search.toLowerCase();
    const matchesSearch =
      course.name.toLowerCase().includes(query) ||
      course.code.toLowerCase().includes(query) ||
      course.faculty.toLowerCase().includes(query);
    const matchesSemester =
      semester === "All Semesters" || course.semester === semester;
    return matchesSearch && matchesSemester;
  }), [courses, search, semester]);

  const totalStudents = courses.reduce((sum, course) => sum + Number(course.students), 0);
  const totalCredits = courses.reduce((sum, course) => sum + Number(course.credits), 0);
  const departmentCount = new Set(courses.map(course => course.department)).size;

  function openAdd() {
    setEditing(null);
    setForm({ ...emptyForm });
    setModal(true);
  }

  function openEdit(course) {
    setEditing(course.id);
    setForm({ ...course });
    setModal(true);
  }

  function saveCourse(event) {
    event.preventDefault();

    if (editing !== null) {
      setCourses(current =>
        current.map(course =>
          course.id === editing ? { ...form, id: editing } : course
        )
      );
    } else {
      setCourses(current => [
        ...current,
        { ...form, id: Date.now() }
      ]);
    }

    setModal(false);
    setEditing(null);
    setForm({ ...emptyForm });
  }

  function deleteCourse(id) {
    if (!window.confirm("Delete this course?")) return;
    setCourses(current => current.filter(course => course.id !== id));
  }

  return (
    <div className="academics-page">
      <section className="academics-hero">
        <div className="academics-hero-copy">
          <span className="academics-eyebrow">CAMPUSOS / ACADEMIC INTELLIGENCE</span>
          <h1>Academics <span>Command Centre</span></h1>
          <p>One workspace to organize courses, subjects and academic schedules.</p>
          <div className="academics-tags">
            <span>✦ Academic workspace</span>
            <span>● Demo environment</span>
          </div>
        </div>
        <div className="academics-hero-visual">
          <div className="academic-orbit orbit-a"></div>
          <div className="academic-orbit orbit-b"></div>
          <div className="academic-orbit orbit-c"></div>
          <div className="academic-core">⌘</div>
          <span>LEARN<br /> • PLAN • GROW</span>
        </div>
      </section>

      <section className="academics-stats">
        <article className="academic-stat">
          <span>◫</span>
          <small>ACTIVE COURSES</small>
          <strong>{courses.length}</strong>
          <p>Courses in directory</p>
        </article>
        <article className="academic-stat">
          <span>◉</span>
          <small>ENROLMENTS</small>
          <strong>{totalStudents}</strong>
          <p>Across listed courses</p>
        </article>
        <article className="academic-stat">
          <span>✧</span>
          <small>DEPARTMENTS</small>
          <strong>{departmentCount}</strong>
          <p>Academic departments</p>
        </article>
        <article className="academic-stat">
          <span>▤</span>
          <small>TOTAL CREDITS</small>
          <strong>{totalCredits}</strong>
          <p>Credits across courses</p>
        </article>
      </section>

      <section className="academics-content">
        <div className="academics-heading">
          <div>
            <span className="academics-eyebrow">ACADEMIC OPERATIONS</span>
            <h2>Manage your academics</h2>
            <p>Organize your course catalogue and weekly schedule.</p>
          </div>
          <button className="academic-primary-btn" onClick={openAdd}>
            + Add Course
          </button>
        </div>

        <div className="academic-tabs">
          <button
            className={activeTab === "Courses" ? "selected" : ""}
            onClick={() => setActiveTab("Courses")}
          >
            ◫ Course Directory
          </button>
          <button
            className={activeTab === "Timetable" ? "selected" : ""}
            onClick={() => setActiveTab("Timetable")}
          >
            ▦ Weekly Timetable
          </button>
        </div>

        {activeTab === "Courses" ? (
          <>
            <div className="academic-toolbar">
              <div className="academic-search">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Search course, code or faculty..."
                />
              </div>
              <select value={semester} onChange={event => setSemester(event.target.value)}>
                <option>All Semesters</option>
                {Array.from({ length: 8 }, (_, index) => `Semester ${index + 1}`).map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="academic-course-grid">
              {filteredCourses.map((course, index) => (
                <article className="academic-course-card" key={course.id}>
                  <div className="course-card-top">
                    <span className={`course-symbol course-symbol-${index % 4}`}>
                      {["⌘", "◇", "▦", "✧"][index % 4]}
                    </span>
                    <span className="course-code">{course.code}</span>
                  </div>
                  <h3>{course.name}</h3>
                  <p className="course-department">{course.department}</p>
                  <div className="course-meta">
                    <span>{course.semester}</span>
                    <span>{course.credits} credits</span>
                  </div>
                  <div className="course-faculty">
                    <span className="course-faculty-avatar">
                      {course.faculty.split(" ").filter(Boolean).slice(-2).map(word => word[0]).join("")}
                    </span>
                    <div>
                      <small>COURSE FACULTY</small>
                      <strong>{course.faculty}</strong>
                    </div>
                  </div>
                  <div className="course-card-footer">
                    <span>♙ {course.students} students</span>
                    <div>
                      <button onClick={() => openEdit(course)}>Edit</button>
                      <button className="course-delete" onClick={() => deleteCourse(course.id)}>Delete</button>
                    </div>
                  </div>
                </article>
              ))}
              {filteredCourses.length === 0 && (
                <div className="academic-empty">No courses match your search.</div>
              )}
            </div>
            <p className="academic-result-count">
              Showing {filteredCourses.length} of {courses.length} courses
            </p>
          </>
        ) : (
          <div className="academic-timetable-wrap">
            <div className="timetable-heading">
              <div>
                <h3>Class schedule</h3>
                <p>Sample weekly timetable · Semester 3</p>
              </div>
              <span className="timetable-badge">DEMO SCHEDULE</span>
            </div>
            <div className="academic-table-scroll">
              <table className="academic-timetable">
                <thead>
                  <tr>
                    <th>TIME</th>
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => (
                      <th key={day}>{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {timetable.map(row => (
                    <tr key={row.time}>
                      <td>{row.time}</td>
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => (
                        <td key={day}>
                          <span className={row[day] === "Practical Lab" ? "lab-slot" : "class-slot"}>
                            {row[day]}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {modal && (
        <div className="academic-modal-overlay" onMouseDown={event => {
          if (event.target === event.currentTarget) setModal(false);
        }}>
          <form className="academic-modal" onSubmit={saveCourse}>
            <div className="academic-modal-heading">
              <div>
                <span className="academics-eyebrow">COURSE MANAGEMENT</span>
                <h2>{editing !== null ? "Edit course" : "Create a course"}</h2>
              </div>
              <button type="button" onClick={() => setModal(false)}>×</button>
            </div>

            <div className="academic-form-grid">
              <label>Course code
                <input required value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} placeholder="e.g. ECS401" />
              </label>
              <label>Course name
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter course name" />
              </label>
              <label>Department
                <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
                  {departments.map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>Semester
                <select value={form.semester} onChange={e => setForm({ ...form, semester: e.target.value })}>
                  {Array.from({ length: 8 }, (_, index) => `Semester ${index + 1}`).map(item => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label>Credits
                <input type="number" min="1" max="10" required value={form.credits} onChange={e => setForm({ ...form, credits: e.target.value })} />
              </label>
              <label>Enrolled students
                <input type="number" min="0" required value={form.students} onChange={e => setForm({ ...form, students: e.target.value })} />
              </label>
              <label className="academic-form-full">Assigned faculty
                <input required value={form.faculty} onChange={e => setForm({ ...form, faculty: e.target.value })} placeholder="Faculty name" />
              </label>
            </div>

            <div className="academic-modal-actions">
              <button type="button" className="academic-cancel-btn" onClick={() => setModal(false)}>Cancel</button>
              <button type="submit" className="academic-primary-btn">
                {editing !== null ? "Save Changes" : "Create Course"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}