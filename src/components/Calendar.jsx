import React, { useState } from "react";
import dayjs from "dayjs";
import CalendarHeader from "./CalendarHeader";
import CalendarCell from "./CalendarCell";


const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function Calendar({ events = [], holidays = [] }) {
  const [currentMonth, setCurrentMonth] = useState(dayjs());

  const daysInMonth = currentMonth.daysInMonth();
  const firstDayOfMonth = currentMonth.startOf("month").day();

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // Filter events/holidays belonging to the current month
  const filteredEvents = events.filter(
    (event) =>
      dayjs(event.date).month() === currentMonth.month() &&
      dayjs(event.date).year() === currentMonth.year()
  );
  const filteredHolidays = holidays.filter(
    (holiday) =>
      dayjs(holiday.date).month() === currentMonth.month() &&
      dayjs(holiday.date).year() === currentMonth.year()
  );

  return (
    <div className="flex gap-6 w-full">
      <div className="w-1/6 bg-white shadow-lg rounded-2xl p-3 flex flex-col items-center">
       
        <div className="flex items-center justify-between w-full mb-3">
          <button
            onClick={() => setCurrentMonth(currentMonth.subtract(1, "year"))}
            className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm"
          >
            ◀
          </button>
          <h2 className="text-lg font-bold text-gray-700">
            {currentMonth.year()}
          </h2>
          <button
            onClick={() => setCurrentMonth(currentMonth.add(1, "year"))}
            className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm"
          >
            ▶
          </button>
        </div>

        {/* Months */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {months.map((month, index) => (
            <button
              key={month}
              onClick={() =>
                setCurrentMonth(currentMonth.month(index)) 
              }
              className={`px-3 py-2 rounded-lg text-sm font-medium transition 
                ${index === currentMonth.month()
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 hover:bg-blue-100 text-gray-700"}`}
            >
              {month}
            </button>
          ))}
        </div>
      </div>

      {/* Center: Calendar */}
      <div className="flex-1 bg-white shadow-xl rounded-3xl p-6 hover:shadow-2xl transition transform hover:-translate-y-1">
        <CalendarHeader
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
        />

        {/* Weekdays */}
        <div className="grid grid-cols-7 gap-2 text-center font-bold text-red-400 mt-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-2 mt-2">
          {calendarDays.map((day, index) => (
            <CalendarCell
              key={index}
              day={day}
              month={currentMonth}
              events={filteredEvents}
              holidays={filteredHolidays}
            />
          ))}
        </div>
      </div>

      <div className="w-1/4 flex flex-col gap-6">
        {/* Events */}
        <div className="bg-white shadow-lg rounded-2xl p-4 overflow-y-auto max-h-[40vh]">
          <h2 className="text-lg font-bold mb-2 text-gray-700">Events</h2>
          {filteredEvents.length > 0 ? (
            <ul className="space-y-2">
              {filteredEvents.map((event, idx) => (
                <li
                  key={idx}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm"
                >
                  {dayjs(event.date).format("DD MMM YYYY")}: {event.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400 text-sm">No events this month</p>
          )}
        </div>

        {/* Holidays */}
        <div className="bg-white shadow-lg rounded-2xl p-4 overflow-y-auto max-h-[40vh]">
          <h2 className="text-lg font-bold mb-2 text-gray-700">Holidays</h2>
          {filteredHolidays.length > 0 ? (
            <ul className="space-y-2">
              {filteredHolidays.map((holiday, idx) => (
                <li
                  key={idx}
                  className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm"
                >
                  {dayjs(holiday.date).format("DD MMM YYYY")}: {holiday.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400 text-sm">No holidays this month</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Calendar;
