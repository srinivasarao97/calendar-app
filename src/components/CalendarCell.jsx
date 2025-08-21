import React, { useState } from "react";
import dayjs from "dayjs";
import Modal from "./Modal"; 

function CalendarCell({ day, month, events }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!day) {
    return <div className="h-24 border rounded-lg bg-gray-100"></div>;
  }

  const date = month.date(day).format("YYYY-MM-DD");
  const todaysEvents = events.filter((event) => event.date === date);

  const isToday = dayjs().isSame(month.date(day), "day");

  
  const visibleEvents = todaysEvents.slice(0, 2);
  const hiddenCount = todaysEvents.length - visibleEvents.length;

  return (
    <>
      <div
        className={`h-24 border rounded-lg p-1 flex flex-col hover:bg-blue-300 text-sm ${
          isToday ? "bg-blue-400 border-blue-500" : "bg-blue-100"
        }`}
      >
        {/* Day number */}
        <div className="text-right font-bold">{day}</div>

        {/* Events */}
        <div className="flex flex-col gap-1 overflow-hidden">
          {visibleEvents.map((event, idx) => (
            <div
              key={event.id}
              className={`px-1 rounded text-black text-xs truncate cursor-pointer ${
                idx % 2 === 0 ? "bg-green-400" : "bg-yellow-200"
              }`}
              title={`${event.title} @ ${event.time} (${event.duration})`}
              onClick={() => setIsModalOpen(true)} 
            >
              {event.title}
            </div>
          ))}

          
          {hiddenCount > 0 && (
            <div
              className="text-red-500 text-xs font-semibold cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              +{hiddenCount} more
            </div>
          )}
        </div>
      </div>

      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Events on ${date}`}
      >
        {todaysEvents.length === 0 ? (
          <p className="text-gray-500 text-sm">No events</p>
        ) : (
          todaysEvents.map((event) => (
            <div
              key={event.id}
              className="p-2 border rounded bg-gray-100 text-sm hover:bg-gray-00"
            >
              <p className="font-bold">{event.title}</p>
              <p>
                {event.time} ({event.duration})
              </p>
            </div>
          ))
        )}
      </Modal>
    </>
  );
}

export default CalendarCell;
