const EventModel = require("../Models/EventModel");

// Create a new event request
const createEvent = async (req, res) => {
  try {
    // Validate required fields
    const requiredFields = ['eventName', 'eventType', 'grades', 'location', 'schedulingMode'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        message: "Missing required fields", 
        fields: missingFields 
      });
    }

    // Validate scheduling mode specific fields
    if (req.body.schedulingMode === 'Manual' && !req.body.date) {
      return res.status(400).json({ 
        message: "Date is required for Manual scheduling mode" 
      });
    }

    if (req.body.schedulingMode === 'Smart' && (!req.body.preferredSlots || req.body.preferredSlots.length === 0)) {
      return res.status(400).json({ 
        message: "Preferred slots are required for Smart scheduling mode" 
      });
    }

    const newEvent = new EventModel({
      ...req.body,
      createdBy: req.body.createdBy || 'default-user'
    });

    await newEvent.save();
    res.status(201).json({ message: "Event created successfully!", eventId: newEvent._id });
  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all events
const getAllEvents = async (req, res) => {
  try {
    const events = await EventModel.find();
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get events by creator
const getMyEvents = async (req, res) => {
  try {
    const events = await EventModel.find({ createdBy: req.query.createdBy });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get a specific event request by ID
const getEventById = async (req, res) => {
  try {
    const event = await EventModel.findOne({ _id: req.params.id });

    if (!event) return res.status(404).json({ message: "Event not found" });

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update event
const updateEventById = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.id);

    if (!event) return res.status(404).json({ message: "Event not found" });
    if (event.status !== "Pending") return res.status(400).json({ message: "Cannot update non-pending event" });

    const updatedEvent = await EventModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedEvent);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete event
const deleteEventById = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.id);

    if (!event) return res.status(404).json({ message: "Event not found" });
    if (event.status !== "Pending") return res.status(400).json({ message: "Cannot delete non-pending event" });

    await EventModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Approve event
const approveEvent = async (req, res) => {
  const { eventId } = req.params;

  try {
    const event = await EventModel.findOneAndUpdate(
      { _id: eventId },
      { status: "Approved" },
      { new: true }
    );

    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: "Event approved successfully", event });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Reject event
const rejectEvent = async (req, res) => {
  const { eventId } = req.params;

  try {
    const event = await EventModel.findOneAndUpdate(
      { _id: eventId },
      { status: "Rejected" },
      { new: true }
    );

    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: "Event rejected successfully", event });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getMyEvents,
  getEventById,
  updateEventById,
  deleteEventById,
  approveEvent,
  rejectEvent
};
