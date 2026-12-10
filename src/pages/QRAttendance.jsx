import { useEffect, useState } from "react";
import QRCode from "qrcode";
import "./QRAttendance.css";

const initialRecords = [
  { id: 1, student: "Aarav Sharma", roll: "ECS-001", course: "Data Structures", time: "09:05 AM", status: "Present" },
  { id: 2, student: "Ananya Patel", roll: "ECS-002", course: "Data Structures", time: "09:07 AM", status: "Present" },
  { id: 3, student: "Kabir Shah", roll: "ECS-005", course: "Data Structures", time: "09:12 AM", status: "Present" },
];

export default function QRAttendance() {
  const [course, setCourse] = useState("Data Structures");
  const [room, setRoom] = useState("A-204");
  const [duration, setDuration] = useState("15");
  const [session, setSession] = useState(null);
  const [records, setRecords] = useState(initialRecords);
  const [qrImage, setQrImage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!session || !session.active) return;

    const timer = setInterval(() => {
      if (Date.now() >= session.expiresAt) {
        setSession(current =>
          current ? { ...current, active: false } : current
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [session]);

  const presentCount = records.filter(r => r.status === "Present").length;
  const attendanceRate = records.length
    ? Math.round((presentCount / records.length) * 100)
    : 0;

  const filteredRecords = records.filter(record => {
    const matchesSearch =
      record.student.toLowerCase().includes(search.toLowerCase()) ||
      record.roll.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || record.status === filter;
    return matchesSearch && matchesFilter;
  });

  function createSession(event) {
    event.preventDefault();

    const now = Date.now();
    const newSession = {
      id: `CAMPUS-${now}`,
      course,
      room,
      createdAt: new Date(now).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      }),
      expiresAt: now + Number(duration) * 60 * 1000,
      active: true
    };

    setSession(newSession);
  }

  function endSession() {
    setSession(current =>
      current ? { ...current, active: false } : null
    );
  }

  function formatRemaining() {
    if (!session) return "—";

    const seconds = Math.max(
      0,
      Math.floor((session.expiresAt - Date.now()) / 1000)
    );

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function exportRecords() {
    const header = "Student,Roll Number,Course,Time,Status";
    const rows = records.map(record =>
      [record.student, record.roll, record.course, record.time, record.status]
        .map(value => `"${String(value).replaceAll('"', '""')}"`)
        .join(",")
    );

    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "campusos-qr-attendance.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  const qrValue = session
    ? JSON.stringify({
        platform: "CampusOS",
        sessionId: session.id,
        course: session.course,
        room: session.room,
        expiresAt: session.expiresAt
      })
    : "";
    useEffect(() => {
  let cancelled = false;

  if (!qrValue) {
    setQrImage("");
    return;
  }

  QRCode.toDataURL(qrValue, {
    width: 190,
    margin: 2,
    errorCorrectionLevel: "H"
  })
    .then(dataUrl => {
      if (!cancelled) setQrImage(dataUrl);
    })
    .catch(error => {
      console.error("QR generation failed:", error);
      if (!cancelled) setQrImage("");
    });

  return () => {
    cancelled = true;
  };
}, [qrValue]);

  return (
    <div className="qr-page">
      <section className="qr-hero">
        <div>
          <span className="qr-eyebrow">CAMPUSOS / SMART CLASSROOM</span>
          <h1>QR Attendance <span>Studio</span></h1>
          <p>Create secure classroom attendance sessions and monitor participation.</p>
          <div className="qr-hero-tags">
            <span>✦ Contactless attendance</span>
            <span>◉ Live session controls</span>
          </div>
        </div>
        <div className="qr-hero-art">
          <div className="qr-art-ring ring-one"></div>
          <div className="qr-art-ring ring-two"></div>
          <div className="qr-art-code">▦</div>
        </div>
      </section>

      <section className="qr-stats">
        <article>
          <span>▦</span>
          <small>SESSIONS CREATED</small>
          <strong>{session ? "1" : "0"}</strong>
          <p>In this demo view</p>
        </article>
        <article>
          <span>✓</span>
          <small>STUDENTS PRESENT</small>
          <strong>{presentCount}</strong>
          <p>Sample attendance records</p>
        </article>
        <article>
          <span>◷</span>
          <small>ATTENDANCE RATE</small>
          <strong>{attendanceRate}%</strong>
          <p>Based on listed records</p>
        </article>
        <article>
          <span>●</span>
          <small>SESSION STATUS</small>
          <strong className={session?.active ? "qr-live-text" : "qr-idle-text"}>
            {session?.active ? "LIVE" : "IDLE"}
          </strong>
          <p>{session?.active ? "QR session is active" : "No active session"}</p>
        </article>
      </section>

      <div className="qr-content-grid">
        <section className="qr-panel qr-create-panel">
          <div className="qr-panel-heading">
            <div>
              <span className="qr-eyebrow">SESSION CONFIGURATION</span>
              <h2>Create attendance session</h2>
              <p>Choose the class details and generate a QR code.</p>
            </div>
            <span className="qr-heading-icon">✦</span>
          </div>

          <form onSubmit={createSession} className="qr-form">
            <label>
              Course / Subject
              <select value={course} onChange={e => setCourse(e.target.value)}>
                <option>Data Structures</option>
                <option>Database Management Systems</option>
                <option>Computer Networks</option>
                <option>Operating Systems</option>
                <option>Web Development</option>
                <option>Software Engineering</option>
              </select>
            </label>

            <label>
              Classroom
              <select value={room} onChange={e => setRoom(e.target.value)}>
                <option>A-204</option>
                <option>A-205</option>
                <option>B-101</option>
                <option>Computer Lab 1</option>
                <option>Computer Lab 2</option>
                <option>Seminar Hall</option>
              </select>
            </label>

            <label>
              Session validity
              <select value={duration} onChange={e => setDuration(e.target.value)}>
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
              </select>
            </label>

            <button className="qr-primary-btn" type="submit">
              {session?.active ? "↻ Generate New QR Session" : "＋ Generate QR Session"}
            </button>
          </form>

          <div className="qr-security-note">
            <span>◈</span>
            <div>
              <strong>Session-based QR</strong>
              <p>Each generated code contains a unique session ID and expiry time.</p>
            </div>
          </div>
        </section>

        <section className="qr-panel qr-display-panel">
          <div className="qr-panel-heading">
            <div>
              <span className="qr-eyebrow">CLASSROOM DISPLAY</span>
              <h2>Attendance QR</h2>
              <p>Display this code for students to scan.</p>
            </div>
            <span className={`qr-status-pill ${session?.active ? "is-live" : ""}`}>
              {session?.active ? "● LIVE" : "○ STANDBY"}
            </span>
          </div>

          <div className="qr-code-stage">
            {session?.active ? (
              <div className="qr-code-box">
{qrImage ? (
  <img
    src={qrImage}
    alt="Attendance QR Code"
    width="190"
    height="190"
  />
) : (
  <p>Generating QR code...</p>
)}              </div>
            ) : (
              <div className="qr-placeholder">
                <span>▦</span>
                <strong>QR code will appear here</strong>
                <small>Generate a session to get started</small>
              </div>
            )}
          </div>

          {session && (
            <div className="qr-session-details">
              <div>
                <small>SESSION ID</small>
                <strong>{session.id}</strong>
              </div>
              <div>
                <small>COURSE / ROOM</small>
                <strong>{session.course} · {session.room}</strong>
              </div>
              <div>
                <small>TIME REMAINING</small>
                <strong className={session.active ? "qr-live-text" : "qr-idle-text"}>
                  {session.active ? formatRemaining() : "Session ended"}
                </strong>
              </div>
              {session.active && (
                <button className="qr-end-btn" onClick={endSession}>
                  End session
                </button>
              )}
            </div>
          )}
        </section>
      </div>

      <section className="qr-panel qr-records-panel">
        <div className="qr-panel-heading qr-records-heading">
          <div>
            <span className="qr-eyebrow">ATTENDANCE REGISTER</span>
            <h2>Session records</h2>
            <p>Review and export the attendance entries shown in this demo.</p>
          </div>
          <button className="qr-export-btn" onClick={exportRecords}>
            ↓ Export CSV
          </button>
        </div>

        <div className="qr-record-filters">
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search student or roll number..."
          />
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="All">All statuses</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>

        <div className="qr-table-wrap">
          <table className="qr-table">
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>ROLL NUMBER</th>
                <th>COURSE</th>
                <th>SCAN TIME</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(record => (
                <tr key={record.id}>
                  <td><strong>{record.student}</strong></td>
                  <td>{record.roll}</td>
                  <td>{record.course}</td>
                  <td>{record.time}</td>
                  <td>
                    <span className="qr-present-badge">{record.status}</span>
                  </td>
                </tr>
              ))}
              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="5" className="qr-empty">No matching records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="qr-record-footer">
          Showing {filteredRecords.length} of {records.length} demo records
        </div>
      </section>

      <p className="qr-demo-disclaimer">
        DEMO MODE · QR generation and session timing work locally. Student scanning,
        identity verification and saving attendance to the database are not connected yet.
      </p>
    </div>
  );
}