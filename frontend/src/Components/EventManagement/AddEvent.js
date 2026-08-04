import React, { useState } from "react";
import axios from "axios";
import "../../styles/add-event.css"

const AddEvent = ({ setModalIsOpen }) => {
  const [formData, setFormData] = useState({
    eventName: "",
    eventType: "Academic",
    grades: [],
    location: "Classroom",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    schedulingMode: "Manual", 
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/event-request", formData);
      if (response.status === 200) {
        setModalIsOpen(false);  // Close the modal on success
        alert("Event added successfully!");
      }
    } catch (err) {
      setError("Failed to create event. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="add-event-container">
      <h2>Create New Event</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit} className="add-event-form">
        <div className="form-group">
          <label className="floating-label">Event Name</label>
          <input
            type="text"
            name="eventName"
            value={formData.eventName}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="floating-label">Event Type</label>
          <select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            className="form-input"
            required
          >
            <option value="Academic">Academic</option>
            <option value="Sport">Sport</option>
            <option value="Extra-Curricular">Extra-Curricular</option>
          </select>
        </div>

        <div className="form-group">
          <label className="floating-label">Grades</label>
          <input
            type="text"
            name="grades"
            value={formData.grades}
            onChange={handleChange}
            placeholder="Enter grades (comma separated)"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="floating-label">Location</label>
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="form-input"
            required
          >
            <option value="Classroom">Classroom</option>
            <option value="Playground">Playground</option>
            <option value="Main Hall">Main Hall</option>
          </select>
        </div>

        <div className="form-group">
          <label className="floating-label">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Event description"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="floating-label">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="floating-label">Start Time</label>
          <input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label className="floating-label">End Time</label>
          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>

        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default AddEvent;
