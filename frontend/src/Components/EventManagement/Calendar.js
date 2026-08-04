import { Calendar, dateFnsLocalizer } from "react-big-calendar"
import format from "date-fns/format"
import parse from "date-fns/parse"
import startOfWeek from "date-fns/startOfWeek"
import getDay from "date-fns/getDay"
import "react-big-calendar/lib/css/react-big-calendar.css"
import { useState } from "react"
import "../../styles/calendar.css"

const locales = {
  "en-US": require("date-fns/locale/en-US"),
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

const events = [
  {
    title: "Science Fair",
    start: new Date(2025, 4, 4, 9, 0),
    end: new Date(2025, 4, 4, 12, 0),
  },
  {
    title: "Parent Meeting",
    start: new Date(2025, 4, 5, 14, 0),
    end: new Date(2025, 4, 5, 15, 30),
  },
]

function CalendarPage() {
  const [myEvents, setMyEvents] = useState(events)

  return (
    <div className="calendar-container">
      <h1 className="calendar-title">📅 Event Calendar</h1>

      <div className="calendar-cards">
        <div className="calendar-card" onClick={() => alert("Add Event Clicked")}>
          <h3>Add</h3>
          <p>Create new event</p>
        </div>
        <div className="calendar-card" onClick={() => alert("My Events Clicked")}>
          <h3>My Events</h3>
          <p>View your events</p>
        </div>
        <div className="calendar-card" onClick={() => alert("Requests Clicked")}>
          <h3>Requests</h3>
          <p>Check pending approvals</p>
        </div>
      </div>

      <div className="calendar-content">
        <Calendar
          localizer={localizer}
          events={myEvents}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
        />
      </div>
    </div>
  )
}

export default CalendarPage
