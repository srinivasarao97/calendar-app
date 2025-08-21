import React, { useState, useEffect } from "react";
import Calendar from "./components/Calendar";
import eventsData from "./data/events.json";
import holidays from "./data/holidays.json";
function App() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setEvents(eventsData);
  }, []);

  return (
    <div className="min-h-screen bg-black-900 flex justify-center items-center p-6">
     <Calendar events={events} holidays={holidays} />;
    </div>
  );
}

export default App;
