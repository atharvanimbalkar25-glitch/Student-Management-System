import { useState } from "react";
import "./StudentID.css";

const initialStudent = {
  name: "Aarav Sharma",
  roll: "ECS-045",
  department: "Computer Engineering",
  year: "Second Year",
  email: "aarav@campus.edu",
  phone: "+91 98765 43210",
  bloodGroup: "O+",
  validUntil: "June 2027",
  status: "Active"
};

export default function StudentID() {
  const [student, setStudent] = useState(initialStudent);
  const [editing, setEditing] = useState(false);
  const [showBack, setShowBack] = useState(false);

  const qrData = JSON.stringify({
    platform: "CampusOS",
    studentId: student.roll,
    name: student.name,
    status: student.status
  });

  function updateField(field, value) {
    setStudent(current => ({ ...current, [field]: value }));
  }

  function downloadID() {
    const card = document.getElementById("campus-student-card");

    if (!card) return;

    window.print();
  }

  return (
    <div className="studentid-page">
      <section className="sid-hero">
        <div>
          <span className="sid-eyebrow">CAMPUSOS / IDENTITY MANAGEMENT</span>
          <h1>Digital Student <span>Identity</span></h1>
          <p>Your campus identity, securely accessible in one place.</p>
          <div className="sid-tags">
            <span>✦ Digital identity</span>
            <span>◈ QR enabled</span>
            <span>● Demo environment</span>
          </div>
        </div>
        <div className="sid-hero-symbol">ID</div>
      </section>

      <section className="sid-layout">
        <div className="sid-preview-section">
          <div className="sid-section-heading">
            <div>
              <span className="sid-eyebrow">YOUR CAMPUS CREDENTIAL</span>
              <h2>Student ID Card</h2>
            </div>
            <span className="sid-active-badge">● {student.status}</span>
          </div>

          <div
            id="campus-student-card"
            className={`sid-card ${showBack ? "sid-flipped" : ""}`}
          >
            <div className="sid-card-front">
              <div className="sid-card-top">
                <div className="sid-college-mark">C</div>
                <div>
                  <strong>CAMPUSOS UNIVERSITY</strong>
                  <small>SMART CAMPUS · STUDENT IDENTITY</small>
                </div>
                <span className="sid-card-chip">STUDENT</span>
              </div>

              <div className="sid-card-body">
                <div className="sid-photo">
                  <span>{student.name.split(" ").map(word => word[0]).slice(0, 2).join("").toUpperCase()}</span>
                </div>

                <div className="sid-student-info">
                  <small>STUDENT NAME</small>
                  <h2>{student.name}</h2>
                  <small>ROLL NUMBER</small>
                  <strong>{student.roll}</strong>
                  <small>DEPARTMENT</small>
                  <strong>{student.department}</strong>
                  <small>ACADEMIC YEAR</small>
                  <strong>{student.year}</strong>
                </div>
              </div>

              <div className="sid-card-bottom">
                <span>VALID UNTIL {student.validUntil.toUpperCase()}</span>
                <span>OFFICIAL DIGITAL ID</span>
              </div>
            </div>

            <div className="sid-card-back">
              <span className="sid-eyebrow">CAMPUSOS · VERIFICATION</span>
              <h2>Student Verification</h2>
              <div className="sid-card-qr">
<div className="sid-qr-placeholder">
  <span>QR PREVIEW</span>
  <small>{student.roll}</small>
</div>              </div>
              <strong>{student.roll}</strong>
              <span>Scan to view encoded demo identity data</span>
              <div className="sid-back-footer">SMART CAMPUS · CAMPUSOS</div>
            </div>
          </div>

          <div className="sid-card-controls">
            <button onClick={() => setShowBack(!showBack)}>
              ↻ Flip ID Card
            </button>
            <button className="sid-download" onClick={downloadID}>
              ↓ Print / Save ID
            </button>
          </div>
          <p className="sid-hint">Demo identity · Not an official college-issued credential.</p>
        </div>

        <section className="sid-details-panel">
          <div className="sid-section-heading">
            <div>
              <span className="sid-eyebrow">IDENTITY PROFILE</span>
              <h2>Student Details</h2>
            </div>
            <button className="sid-edit-btn" onClick={() => setEditing(!editing)}>
              {editing ? "Cancel" : "✎ Edit"}
            </button>
          </div>

          <div className="sid-detail-list">
            {[
              ["Full Name", "name"],
              ["Roll Number", "roll"],
              ["Department", "department"],
              ["Academic Year", "year"],
              ["Email Address", "email"],
              ["Phone Number", "phone"],
              ["Blood Group", "bloodGroup"],
              ["Valid Until", "validUntil"]
            ].map(([label, field]) => (
              <div className="sid-detail-item" key={field}>
                <span>{label}</span>
                {editing ? (
                  <input
                    value={student[field]}
                    onChange={event => updateField(field, event.target.value)}
                  />
                ) : (
                  <strong>{student[field]}</strong>
                )}
              </div>
            ))}
          </div>

          {editing && (
            <button className="sid-save-btn" onClick={() => setEditing(false)}>
              Save Changes
            </button>
          )}
        </section>
      </section>

      <section className="sid-security-panel">
        <div className="sid-security-icon">◈</div>
        <div>
          <strong>Digital Identity Security</strong>
          <p>This demo card contains sample information. QR data is not connected to a verified student database yet.</p>
        </div>
        <span className="sid-security-status">DEMO MODE</span>
      </section>
    </div>
  );
}