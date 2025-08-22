import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaVideo, FaPlus, FaCalendarAlt, FaDesktop, FaCog } from "react-icons/fa";
import "./Homepage.css";

const Homepage = () => {
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false);

 
  const handleNewMeeting = () => {
    const newRoomId = Math.random().toString(36).substring(2, 9);
    navigate(`/room/${newRoomId}`);
  };

  
  const handleJoinPage = () => {
    const guestId = "Guest_" + Math.random().toString(36).substring(2, 6);
    navigate(`/room/${guestId}`);
  };

 
  const handleSchedule = () => {
    alert("Schedule feature coming soon!");
  };

  
  const handleShareScreen = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      console.log("Screen sharing started:", stream);
      alert("Screen sharing started (check console log).");
    } catch (err) {
      console.error("Error sharing screen:", err);
      alert("Screen sharing failed or was canceled.");
    }
  };

  return (
    <div className="homepage-container">
        <div className="homepage">
          {/* Top Navbar */}
          <header className="navbar">
            <div className="navbar-left">VideoCall</div>
            <div className="navbar-right">
              <FaCog
                size={20}
                className="settings-icon"
                onClick={() => setShowSettings(!showSettings)}
              />
              {showSettings && (
                <div className="settings-dropdown">
                  <div className="dropdown-item">Profile</div>
                  <div className="dropdown-item">Theme</div>
                  <div className="dropdown-item">Logout</div>
                </div>
              )}
            </div>
          </header>

          <div className="content">
            <div className="main-content">
              <div className="button-grid">
                <button className="card orange" onClick={handleNewMeeting}>
                  <FaVideo size={40} />
                  <span>New Meeting</span>
                </button>

                <button className="card blue" onClick={handleJoinPage}>
                  <FaPlus size={40} />
                  <span>Join</span>
                </button>

                <button className="card blue" onClick={handleSchedule}>
                  <FaCalendarAlt size={40} />
                  <span>Schedule</span>
                </button>

                <button className="card blue" onClick={handleShareScreen}>
                  <FaDesktop size={40} />
                  <span>Share Screen</span>
                </button>
              </div>
            </div>

            
            <div className="sidebar">
              <div className="time">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
              <div className="date">
                {new Date().toLocaleDateString(undefined, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="events">No events scheduled.</div>
            </div>
          </div>
        </div>

    </div>
  );
};

export default Homepage;

