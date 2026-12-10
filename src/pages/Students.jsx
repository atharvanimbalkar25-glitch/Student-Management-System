import { useMemo, useState } from "react";
import "./Students.css";

const starterStudents = [
  { id: 1, name: "Aarav Sharma", roll: "ECS-001", department: "Computer Engineering", year: "Second Year", email: "aarav@campus.edu", phone: "9876543210", status: "Active" },
  { id: 2, name: "Ananya Patel", roll: "ECS-002", department: "Computer Engineering", year: "Second Year", email: "ananya@campus.edu", phone: "9876543211", status: "Active" },
  { id: 3, name: "Rohan Mehta", roll: "IT-003", department: "Information Technology", year: "Third Year", email: "rohan@campus.edu", phone: "9876543212", status: "Active" },
  { id: 4, name: "Isha Desai", roll: "EXTC-004", department: "Electronics", year: "First Year", email: "isha@campus.edu", phone: "9876543213", status: "Active" },
  { id: 5, name: "Kabir Shah", roll: "ECS-005", department: "Computer Engineering", year: "Third Year", email: "kabir@campus.edu", phone: "9876543214", status: "Inactive" },
  { id: 6, name: "Meera Joshi", roll: "IT-006", department: "Information Technology", year: "Second Year", email: "meera@campus.edu", phone: "9876543215", status: "Active" },
];

const emptyForm = {
  name: "", roll: "", department: "Computer Engineering",
  year: "First Year", email: "", phone: "", status: "Active"
};

const departments = [
  "Computer Engineering",
  "Information Technology",
  "Electronics",
  "Mechanical Engineering"
];

export default function Students() {
  const [students, setStudents] = useState(starterStudents);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [year, setYear] = useState("All Years");
  const [status, setStatus] = useState("All Status");
  const [modal, setModal] = useState("");
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const filtered = useMemo(() => students.filter((s) => {
    const q = search.toLowerCase();
    return (
      (s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)) &&
      (department === "All Departments" || s.department === department) &&
      (year === "All Years" || s.year === year) &&
      (status === "All Status" || s.status === status)
    );
  }), [students, search, department, year, status]);

  const activeCount = students.filter(s => s.status === "Active").length;
  const inactiveCount = students.length - activeCount;
  const departmentCount = new Set(students.map(s => s.department)).size;
const departmentStats = departments.map((name) => ({
  name,
  count: students.filter(s => s.department === name).length,
  percentage: students.length
    ? Math.round(
        (students.filter(s => s.department === name).length / students.length) * 100
      )
    : 0
}));

const yearStats = ["First Year", "Second Year", "Third Year", "Final Year"].map(name => ({
  name,
  count: students.filter(s => s.year === name).length
}));
  function openAdd() {
    setForm(emptyForm);
    setEditingId(null);
    setModal("form");
  }

  function openEdit(student) {
    setForm({ ...student });
    setEditingId(student.id);
    setModal("form");
    setSelected(null);
  }

  function saveStudent(e) {
    e.preventDefault();

    const duplicate = students.some(
      s => s.roll.toLowerCase() === form.roll.trim().toLowerCase() && s.id !== editingId
    );

    if (duplicate) {
      alert("This roll number is already registered.");
      return;
    }

    const cleanForm = {
      ...form,
      name: form.name.trim(),
      roll: form.roll.trim(),
      email: form.email.trim(),
      phone: form.phone.trim()
    };

    if (editingId) {
      setStudents(prev => prev.map(s => s.id === editingId ? { ...s, ...cleanForm } : s));
    } else {
      setStudents(prev => [...prev, { ...cleanForm, id: Date.now() }]);
    }

    setModal("");
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteStudent(student) {
    if (!window.confirm(`Delete ${student.name}'s record?`)) return;
    setStudents(prev => prev.filter(s => s.id !== student.id));
    setSelected(null);
  }

  function exportCSV() {
    const headers = ["Name", "Roll Number", "Department", "Year", "Email", "Phone", "Status"];
    const rows = filtered.map(s => [s.name, s.roll, s.department, s.year, s.email, s.phone, s.status]);
    const csv = [headers, ...rows]
      .map(row => row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "campusos-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="students-page">
      <header className="sm-hero">
        <div>
          <span className="sm-eyebrow">CAMPUSOS / PEOPLE INTELLIGENCE</span>
          <h1>Student <span>Command Centre</span></h1>
          <p>One place to manage, explore and understand your student community.</p>
        </div>
        <button className="sm-primary" onClick={openAdd}>＋ Add Student</button>
      </header>

      <section className="sm-stats">
        <article className="sm-stat sm-stat-main">
          <span className="sm-stat-icon">◈</span>
          <small>TOTAL STUDENTS</small>
          <strong>{students.length.toLocaleString()}</strong>
          <p>Registered student records</p>
        </article>
        <article className="sm-stat">
          <span className="sm-stat-icon green">↗</span>
          <small>ACTIVE STUDENTS</small>
          <strong>{activeCount}</strong>
          <p>Currently active records</p>
        </article>
        <article className="sm-stat">
          <span className="sm-stat-icon purple">⌘</span>
          <small>DEPARTMENTS</small>
          <strong>{departmentCount}</strong>
          <p>Departments represented</p>
        </article>
        <article className="sm-stat">
          <span className="sm-stat-icon orange">◷</span>
          <small>INACTIVE</small>
          <strong>{inactiveCount}</strong>
          <p>Inactive student records</p>
        </article>
      </section>

      <section className="sm-directory">
        <section className="sm-analytics">
  <div className="sm-analytics-card">
    <div className="sm-analytics-heading">
      <div>
        <span className="sm-eyebrow">POPULATION INSIGHTS</span>
        <h2>Department Distribution</h2>
      </div>
      <span className="sm-live-tag">LIVE DATA</span>
    </div>

    {departmentStats.map((item) => (
      <div className="sm-bar-item" key={item.name}>
        <div className="sm-bar-label">
          <span>{item.name}</span>
          <strong>{item.count}</strong>
        </div>
        <div className="sm-bar-track">
          <div
            className="sm-bar-fill"
            style={{ width: `${item.percentage}%` }}
          />
        </div>
      </div>
    ))}
  </div>

  <div className="sm-analytics-card">
    <div className="sm-analytics-heading">
      <div>
        <span className="sm-eyebrow">ACADEMIC OVERVIEW</span>
        <h2>Year-wise Students</h2>
      </div>
      <span className="sm-live-tag">LIVE DATA</span>
    </div>

    <div className="sm-year-grid">
      {yearStats.map((item, index) => (
        <div className="sm-year-item" key={item.name}>
          <div className={`sm-year-icon year-${index + 1}`}>
            0{index + 1}
          </div>
          <div>
            <strong>{item.count}</strong>
            <span>{item.name}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
        <div className="sm-section-head">
          <div>
            <span className="sm-eyebrow">DIRECTORY</span>
            <h2>Student Records</h2>
            <p>Search, filter and manage individual profiles.</p>
          </div>
          <button className="sm-export" onClick={exportCSV}>↓ Export CSV</button>
        </div>

        <div className="sm-filters">
          <div className="sm-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search name, roll number or email..."
            />
          </div>
          <select value={department} onChange={e => setDepartment(e.target.value)}>
            <option>All Departments</option>
            {departments.map(d => <option key={d}>{d}</option>)}
          </select>
          <select value={year} onChange={e => setYear(e.target.value)}>
            <option>All Years</option>
            <option>First Year</option>
            <option>Second Year</option>
            <option>Third Year</option>
            <option>Final Year</option>
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="sm-results">
          <span>SHOWING <b>{filtered.length}</b> OF <b>{students.length}</b> STUDENTS</span>
          <button onClick={() => { setSearch(""); setDepartment("All Departments"); setYear("All Years"); setStatus("All Status"); }}>
            Reset filters ↺
          </button>
        </div>

        <div className="sm-table-wrap">
          <table className="sm-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>ROLL NUMBER</th>
                <th>DEPARTMENT</th>
                <th>YEAR</th>
                <th>STATUS</th>
                <th>PROFILE</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(student => (
                <tr key={student.id}>
                  <td>
                    <div className="sm-person">
                      <div className="sm-avatar">{student.name.charAt(0).toUpperCase()}</div>
                      <div><b>{student.name}</b><small>{student.email}</small></div>
                    </div>
                  </td>
                  <td className="sm-roll">{student.roll}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td><span className={`sm-status ${student.status.toLowerCase()}`}>{student.status}</span></td>
                  <td><button className="sm-view" onClick={() => { setSelected(student); setModal("profile"); }}>Open Profile ↗</button></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="6" className="sm-empty">No matching students. Try changing your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="sm-footnote">
        <span>●</span> DEMO DATA · Changes are currently stored in this browser session only.
      </div>

      {modal === "form" && (
        <div className="sm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setModal(""); }}>
          <form className="sm-modal" onSubmit={saveStudent}>
            <div className="sm-modal-head">
              <div><span className="sm-eyebrow">STUDENT RECORD</span><h2>{editingId ? "Edit Student" : "Register Student"}</h2></div>
              <button type="button" className="sm-close" onClick={() => setModal("")}>×</button>
            </div>
            <div className="sm-form-grid">
              <label>Full name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter full name" /></label>
              <label>Roll number<input required value={form.roll} onChange={e => setForm({...form, roll:e.target.value})} placeholder="e.g. ECS-007" /></label>
              <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="student@college.edu" /></label>
              <label>Phone number<input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="Phone number" /></label>
              <label>Department<select value={form.department} onChange={e => setForm({...form, department:e.target.value})}>{departments.map(d => <option key={d}>{d}</option>)}</select></label>
              <label>Academic year<select value={form.year} onChange={e => setForm({...form, year:e.target.value})}><option>First Year</option><option>Second Year</option><option>Third Year</option><option>Final Year</option></select></label>
              <label>Status<select value={form.status} onChange={e => setForm({...form, status:e.target.value})}><option>Active</option><option>Inactive</option></select></label>
            </div>
            <div className="sm-modal-actions">
              <button type="button" className="sm-cancel" onClick={() => setModal("")}>Cancel</button>
              <button className="sm-primary" type="submit">{editingId ? "Save Changes" : "Create Student"}</button>
            </div>
          </form>
        </div>
      )}

      {modal === "profile" && selected && (
        <div className="sm-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setModal(""); }}>
          <div className="sm-modal sm-profile-modal">
            <div className="sm-modal-head">
              <div><span className="sm-eyebrow">STUDENT PROFILE</span><h2>Identity Overview</h2></div>
              <button className="sm-close" onClick={() => setModal("")}>×</button>
            </div>
            <div className="sm-profile-banner">
              <div className="sm-profile-avatar">{selected.name.charAt(0).toUpperCase()}</div>
              <div><h2>{selected.name}</h2><p>{selected.roll}</p><span className={`sm-status ${selected.status.toLowerCase()}`}>{selected.status}</span></div>
            </div>
            <div className="sm-profile-grid">
              <div><small>DEPARTMENT</small><b>{selected.department}</b></div>
              <div><small>ACADEMIC YEAR</small><b>{selected.year}</b></div>
              <div><small>EMAIL ADDRESS</small><b>{selected.email}</b></div>
              <div><small>PHONE NUMBER</small><b>{selected.phone || "Not provided"}</b></div>
            </div>
            <div className="sm-modal-actions">
              <button className="sm-delete" onClick={() => deleteStudent(selected)}>Delete</button>
              <button className="sm-primary" onClick={() => openEdit(selected)}>✎ Edit Student</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}