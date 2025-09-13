import React, { useEffect, useState } from "react";
import "../style/Document.css";

const Document = () => {
  const [docData, setDocData] = useState(null);

  // Dummy data (baad mai API se replace karna hai)
  useEffect(() => {
    const dummyData = {
      topic: "Team Productivity and Remote Work Challenges",
      date: "September 10, 2025",
      attendees: ["Ali", "Sara", "Ahmed", "Fatima", "John"],
      keyPoints: [
        "Remote Collaboration Issues: Delays in communication and lack of face-to-face interaction.",
        "Daily Stand-up Meetings: Should be time-boxed to 15 minutes to maintain productivity.",
        "Tools & Platforms: Trello for task tracking, Slack for communication, integrated for updates.",
        "Technical Challenges: Internet issues; meetings will be recorded and summaries shared."
      ],
      decisions: [
        "Daily 15-minute stand-up at 10:00 AM sharp.",
        "Trello board set up for all active projects.",
        "Slack streamlined with dedicated channels.",
        "All meetings recorded and shared within 24 hours."
      ],
      actionItems: [
        "Ali: Create Trello board and invite members by Sept 12.",
        "Sara: Organize Slack channels by Sept 13.",
        "Ahmed: Set up meeting recordings.",
        "Fatima: Prepare remote communication guidelines.",
        "John: Test Trello–Slack integration."
      ],
      nextMeeting: [
        "Date: September 17, 2025",
        "Agenda: Review progress on Trello, Slack, and action items."
      ]
    };

    setDocData(dummyData);
  }, []);

  if (!docData) return <p>Loading document...</p>;

  return (
    <div className="a4-page">
      <h1>Generated Document</h1>

      {/* Meeting Summary */}
      <div className="section">
        <h2>Meeting Summary</h2>
        <p>
          <strong>Topic:</strong> {docData.topic}
        </p>
        <p>
          <strong>Date:</strong> {docData.date}
        </p>
        <p>
          <strong>Attendees:</strong> {docData.attendees.join(", ")}
        </p>
      </div>

      {/* Key Discussion Points */}
      <div className="section">
        <h2>Key Discussion Points</h2>
        <ul className="key-points">
          {docData.keyPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>

      {/* Decisions Taken */}
      <div className="section">
        <h2>Decisions Taken</h2>
        <ul className="decisions">
          {docData.decisions.map((decision, index) => (
            <li key={index}>{decision}</li>
          ))}
        </ul>
      </div>

      {/* Action Items */}
      <div className="section">
        <h2>Action Items</h2>
        <ul className="action-items">
          {docData.actionItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Next Meeting */}
      <div className="section">
        <h2>Next Meeting</h2>
        <ul className="next-meeting">
          {docData.nextMeeting.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Document;
