import { useMemo, useState } from "react";
import "./Faculty.css";import "./Faculty.css";

const initialFaculty = [
  { id: 1, name: "Dr. Ananya Mehta", email: "ananya@campus.edu", department: "Computer Engineering", designation: "Professor", subjects: "Data Structures", workload: 16, status: "Available" },
  { id: 2, name: "Prof. Rahul Desai", email: "rahul@campus.edu", department: "Information Technology", designation: "Assistant Professor", subjects: "Web Development", workload: 14, status: "Available" },
  { id: 3, name: "Dr. Sneha Kulkarni", email: "sneha@campus.edu", department: "Computer Engineering", designation: "Associate Professor", subjects: "Database Systems", workload: 18, status: "On Leave" },
  { id: 4, name: "Prof. Arjun Shah", email: "arjun@campus.edu", department: "Electronics", designation: "Assistant Professor", subjects: "Digital Electronics", workload: 12, status: "Available" },
  { id: 5, name: "Dr. Neha Patil", email: "neha@campus.edu", department: "Mechanical Engineering", designation: "Professor", subjects: "Engineering Mechanics", workload: 20, status: "Available" }
];

const emptyForm = {
  name: "",
  email: "",
  department: "Computer Engineering",
  designation: "Assistant Professor",
  subjects: "",
  workload: 12,
  status: "Available"
};

const departments = [
  "All Departments",
  "Computer Engineering",
  "Information Technology",
  "Electronics",
  "Mechanical Engineering",
  "Civil Engineering"
];

export default function Faculty() {
  const [faculty, setFaculty] = useState(initialFaculty);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredFaculty = useMemo(() => {
    return faculty.filter(person => {
      const matchesSearch =
        person.name.toLowerCase().includes(search.toLowerCase()) ||
        person.email.toLowerCase().includes(search.toLowerCase()) ||
        person.subjects.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All Departments" ||
        person.department === department;

      const matchesStatus =
        statusFilter === "All" || person.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [faculty, search, department, statusFilter]);

  const availableCount = faculty.filter(f => f.status === "Available").length;
  const totalWorkload = faculty.reduce((sum, f) => sum + Number(f.workload), 0);
  const averageWorkload = faculty.length
    ? Math.round(totalWorkload / faculty.length)
    : 0;

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setModal(true);
  }

  function openEdit(person) {
    setEditing(person.id);
    setForm({
      name: person.name,
      email: person.email,
      department: person.department,
      designation: person.designation,
      subjects: person.subjects,
      workload: person.workload,
      status: person.status
    });
    setModal(true);
    setSelected(null);
  }

  function saveFaculty(event) {
    event.preventDefault();

    if (editing !== null) {
      setFaculty(current =>
        current.map(person =>
          person.id === editing ? { ...form, id: editing } : person
        )
      );
    } else {
      setFaculty(current => [
        ...current,
        { ...form, id: Date.now() }
      ]);
    }

    setModal(false);
    setEditing(null);
    setForm(emptyForm);
  }

  function deleteFaculty(id) {
    if (!window.confirm("Delete this faculty record?")) return;
    setFaculty(current => current.filter(person => person.id !== id));
    setSelected(null);
  }

  function initials(name) {
    return name
      .replace("Dr. ", "")
      .replace("Prof. ", "")
      .split(" ")
      .map(part => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <div>
          <span className="faculty-eyebrow">CAMPUSOS / PEOPLE INTELLIGENCE</span>
          <h1>Faculty <span>Command Centre</span></h1>
          <p>Manage your academic team, teaching workload and faculty directory.</p>
          <div className="faculty-hero-tags">
            <span>✦ Faculty workspace</span>
            <span>● Demo environment</span>
          </div>
        </div>
        <div className="faculty-hero-art">
          <div className="faculty-orbit orbit-one"></div>
          <div className="faculty-orbit orbit-two"></div>
          <div className="faculty-orbit orbit-three"></div>
          <div className="faculty-orbit-core">✦</div>
          <span className="faculty-art-label">HUMAN<br />CAPITAL</span>
        </div>
      </section>

      <section className="faculty-stats">
        <article className="faculty-stat stat-blue">
          <span className="faculty-stat-icon">♙</span>
          <small>TOTAL FACULTY</small>
          <strong>{faculty.length}</strong>
          <p>Registered faculty members</p>
        </article>
        <article className="faculty-stat stat-green">
          <span className="faculty-stat-icon">✓</span>
          <small>AVAILABLE NOW</small>
          <strong>{availableCount}</strong>
          <p>Currently available</p>
        </article>
        <article className="faculty-stat stat-violet">
          <span className="faculty-stat-icon">▤</span>
          <small>DEPARTMENTS</small>
          <strong>{new Set(faculty.map(f => f.department)).size}</strong>
          <p>With faculty records</p>
        </article>
        <article className="faculty-stat stat-orange">
          <span className="faculty-stat-icon">◷</span>
          <small>AVG. WEEKLY LOAD</small>
          <strong>{averageWorkload}<small> hrs</small></strong>
          <p>Hours per faculty member</p>
        </article>
      </section>

      <section className="faculty-workload">
        <div className="faculty-section-title">
          <div>
            <span className="faculty-eyebrow">TEAM OVERVIEW</span>
            <h2>Teaching workload</h2>
          </div>
          <span className="faculty-demo-tag">BASED ON CURRENT RECORDS</span>
        </div>
        <div className="faculty-workload-grid">
          {faculty.slice(0, 4).map((person, index) => (
            <div className="faculty-load-card" key={person.id}>
              <div className={`faculty-avatar avatar-${index % 4}`}>
                {initials(person.name)}
              </div>
              <div className="faculty-load-info">
                <strong>{person.name}</strong>
                <span>{person.department}</span>
                <div className="faculty-load-track">
                  <div
                    style={{
                      width: `${Math.min(Number(person.workload) / 24 * 100, 100)}%`
                    }}
                  />
                </div>
                <small>{person.workload} teaching hours / week</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faculty-directory">
        <div className="faculty-section-title">
          <div>
            <span className="faculty-eyebrow">PEOPLE DIRECTORY</span>
            <h2>Faculty members</h2>
            <p>Search, view and manage your academic team.</p>
          </div>
          <button className="faculty-add-btn" onClick={openAdd}>
            + Add Faculty
          </button>
        </div>

        <div className="faculty-filters">
          <div className="faculty-search">
            <span>⌕</span>
            <input
              placeholder="Search name, email or subject..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select value={department} onChange={e => setDepartment(e.target.value)}>
            {departments.map(item => <option key={item}>{item}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Available">Available</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>

        <div className="faculty-table-wrap">
          <table className="faculty-table">
            <thead>
              <tr>
                <th>FACULTY MEMBER</th>
                <th>DEPARTMENT</th>
                <th>DESIGNATION</th>
                <th>WEEKLY LOAD</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredFaculty.map((person, index) => (
                <tr key={person.id}>
                  <td>
                    <div className="faculty-person">
                      <div className={`faculty-avatar avatar-${index % 4}`}>
                        {initials(person.name)}
                      </div>
                      <div>
                        <strong>{person.name}</strong>
                        <small>{person.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>{person.department}</td>
                  <td>{person.designation}</td>
                  <td><strong className="faculty-hours">{person.workload} hrs</strong></td>
                  <td>
                    <span className={`faculty-status ${person.status === "Available" ? "is-available" : "is-leave"}`}>
                      {person.status}
                    </span>
                  </td>
                  <td>
                    <div className="faculty-actions">
                      <button onClick={() => setSelected(person)}>View</button>
                      <button onClick={() => openEdit(person)}>Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredFaculty.length === 0 && (
                <tr><td colSpan="6" className="faculty-empty">No faculty members match your search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="faculty-table-footer">
          Showing <strong>{filteredFaculty.length}</strong> of <strong>{faculty.length}</strong> faculty members
        </div>
      </section>

      {modal && (
        <div className="faculty-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setModal(false);
        }}>
          <form className="faculty-modal" onSubmit={saveFaculty}>
            <div className="faculty-modal-head">
              <div>
                <span className="faculty-eyebrow">FACULTY RECORD</span>
                <h2>{editing !== null ? "Edit faculty member" : "Add faculty member"}</h2>
              </div>
              <button type="button" className="faculty-close" onClick={() => setModal(false)}>×</button>
            </div>

            <div className="faculty-form-grid">
              <label>Full name
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter full name" />
              </label>
              <label>Email address
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@campus.edu" />
              </label>
              <label>Department
                <select value={form.department} onChange={e => setForm({ ...form, department: e.target.value })}>
                  {departments.slice(1).map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>Designation
                <select value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })}>
                  <option>Professor</option>
                  <option>Associate Professor</option>
                  <option>Assistant Professor</option>
                  <option>Lecturer</option>
                </select>
              </label>
              <label>Subject
                <input required value={form.subjects} onChange={e => setForm({ ...form, subjects: e.target.value })} placeholder="Subject taught" />
              </label>
              <label>Weekly teaching hours
                <input required type="number" min="0" max="40" value={form.workload} onChange={e => setForm({ ...form, workload: e.target.value })} />
              </label>
              <label className="faculty-full-field">Availability
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option>Available</option>
                  <option>On Leave</option>
                </select>
              </label>
            </div>

            <div className="faculty-modal-actions">
              <button type="button" className="faculty-cancel" onClick={() => setModal(false)}>Cancel</button>
              <button type="submit" className="faculty-add-btn">
                {editing !== null ? "Save Changes" : "Create Faculty"}
              </button>
            </div>
          </form>
        </div>
      )}

      {selected && (
        <div className="faculty-overlay" onMouseDown={e => {
          if (e.target === e.currentTarget) setSelected(null);
        }}>
          <div className="faculty-modal faculty-profile-modal">
            <div className="faculty-modal-head">
              <div>
                <span className="faculty-eyebrow">FACULTY PROFILE</span>
                <h2>Member overview</h2>
              </div>
              <button className="faculty-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="faculty-profile-banner">
              <div className="faculty-profile-avatar">{initials(selected.name)}</div>
              <div>
                <h2>{selected.name}</h2>
                <p>{selected.designation}</p>
                <span className={`faculty-status ${selected.status === "Available" ? "is-available" : "is-leave"}`}>{selected.status}</span>
              </div>
            </div>
            <div className="faculty-profile-grid">
              <div><small>EMAIL</small><strong>{selected.email}</strong></div>
              <div><small>DEPARTMENT</small><strong>{selected.department}</strong></div>
              <div><small>SUBJECT</small><strong>{selected.subjects}</strong></div>
              <div><small>WEEKLY TEACHING LOAD</small><strong>{selected.workload} hours</strong></div>
            </div>
            <div className="faculty-modal-actions">
              <button className="faculty-delete" onClick={() => deleteFaculty(selected.id)}>Delete</button>
              <button className="faculty-cancel" onClick={() => setSelected(null)}>Close</button>
              <button className="faculty-add-btn" onClick={() => openEdit(selected)}>Edit Profile</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}