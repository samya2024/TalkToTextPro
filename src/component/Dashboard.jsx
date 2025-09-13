import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Dashboard.css";
import logoImg from "../assets/Gemini_Generated_Image_d8scabd8scabd8sc.png";

const Dashboard = () => {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName("");
    }
  };


  const navigate = useNavigate();
  const openDocument = () => {
    navigate("/document");
  };

  return (
    <div className="container">
   
      <div className="sidebar"></div>

     
      <div className="content">
        <div className="header">
          <div className="logo">
            <img src={logoImg} alt="Noted AI Logo" />
          </div>
          <div className="nav">
            <a href="#" className="active">History</a>
            <a href="#">Settings</a>
            <a href="#">Logout</a>
          </div>
        </div>

        <h2>Generate Meeting Notes</h2>

        <div className="form">
          <div className="upload-box">
            <p>🎤 Upload Audio File</p>
            <input
              type="file"
              id="fileUpload"
              accept="audio/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <label htmlFor="fileUpload" className="browse-btn">
              Browse...
            </label>
            <p
              id="fileName"
              style={{ marginTop: "8px", fontSize: "13px", color: "#444" }}
            >
              {fileName}
            </p>
          </div>

          <div className="input-group">
            <input type="text" placeholder="Meeting link" />
            <select>
              <option defaultValue>Language</option>
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
              <option>Chinese (Mandarin)</option>
              <option>Arabic</option>
              <option>Hindi</option>
              <option>Urdu</option>
              <option>Italian</option>
              <option>Russian</option>
              <option>Japanese</option>
            </select>
          </div>
        </div>

        <button className="process-btn" onClick={openDocument}>
          Start Processing
        </button>
        <button className="pdf-btn">📄 Convert to Pdf</button>

        <div className="progress">
          <span>Transcription</span>
          <span>Translation</span>
          <span>Summary</span>
        </div>
        <div className="progress-bar">
          <div></div>
        </div>

        <div className="icons">
          <i className="fas fa-sticky-note"></i>
          <i className="fas fa-microphone"></i>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
