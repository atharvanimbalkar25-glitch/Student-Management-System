import { useState } from "react";
import "./StudentCheckIn.css";

export default function StudentCheckIn({ session }) {
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const expired = !session || Date.now() >= Number(session.expiresAt);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (expired) {
      setError("This attendance session has expired.");
      return;
    }

    if (!name.trim() || !roll.trim()) {
      setError("Please enter your name and roll number.");
      return;
    }

    setSubmitted(true);
  }

  return (
    <main className="student-checkin">
      <div className="checkin-card">
        <div className="checkin-logo">C</div>
        <span className="checkin-eyebrow">CAMPUSOS · STUDENT PORTAL</span>
        <h1>Attendance <span>Check-In</span></h1>
        <p className="checkin-description">
          Verify your classroom session and submit your attendance.
        </p>

        {expired ? (
          <div className="checkin-message error">
            This attendance session is invalid or has expired.
          </div>
        ) : submitted ? (
          <div className="checkin-message success">
            <h2>Attendance submitted!</h2>
            <p>Your check-in has been recorded in this demo session.</p>
            <p><strong>{name}</strong> · {roll}</p>
          </div>
        ) : (
          <>
            <div className="checkin-session">
              <small>COURSE</small>
              <strong>{session.course}</strong>
              <small>CLASSROOM</small>
              <strong>{session.room}</strong>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Student name
                <input
                  value={name}
                  onChange={event => setName(event.target.value)}
                  placeholder="Enter your full name"
                />
              </label>

              <label>
                Roll number
                <input
                  value={roll}
                  onChange={event => setRoll(event.target.value)}
                  placeholder="Enter your roll number"
                />
              </label>

              {error && <p className="checkin-error">{error}</p>}

              <button type="submit">Submit Attendance →</button>
            </form>
          </>
        )}

        <p className="checkin-footer">SMART CAMPUS · CAMPUSOS</p>
      </div>
    </main>
  );
}