import React from "react";

function CalendarHeader({ currentMonth, setCurrentMonth }) {
  const prevMonth = () => setCurrentMonth(currentMonth.subtract(1, "month"));
  const nextMonth = () => setCurrentMonth(currentMonth.add(1, "month"));

  return (
    <div className="flex items-center justify-between">
      <button
        onClick={prevMonth}
        className="px-3 py-1 bg-blue-300 rounded-lg hover:bg-blue-500"
      >
        ←
      </button>
      <h1 className="text-2xl font-bold">{currentMonth.format("MMMM YYYY")}</h1>
      <button
        onClick={nextMonth}
        className="px-3 py-1 bg-blue-300 rounded-lg hover:bg-blue-500"
      >
        →
      </button>
    </div>
  );
}

export default CalendarHeader;
