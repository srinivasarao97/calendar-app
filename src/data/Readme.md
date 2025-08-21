# 📅 React + Tailwind Calendar Application

A customizable and responsive **Calendar Web Application** built using **React, Tailwind CSS, and Day.js**.  
This project displays **events and holidays** for each month with navigation controls, and also supports **month/year navigation via a sidebar**.

---

## 🚀 Features

- 📆 **Interactive Calendar**
  - Displays days of the selected month with current-day highlight.
  - Navigate months and years using **Previous/Next** buttons.

- 🎉 **Events Section**
  - Lists all events belonging to the selected month.
  - Automatically updates when you change the month/year.

- 🏖 **Holidays Section**
  - Displays important holidays for the selected month.
  - Scrollable section with neat card styling.

- 📌 **Month/Year Sidebar**
  - Sidebar with month names for quick navigation.
  - Year navigation with Previous/Next year buttons.

- 🎨 **Modern UI with TailwindCSS**
  - Curved, floating card-based layout.
  - Responsive design that works on desktop and mobile.

---

## 🛠 Tech Stack

- **Frontend:** React.js  
- **Styling:** Tailwind CSS  
- **Date Handling:** Day.js  
- **Data Source:** Static `events.json` and `holidays.json`  

---

## 📂 Project Structure

calendar-app/
│── public/
│ └── index.html
│
│── src/
│ ├── components/
│ │ ├── Calendar.jsx
│ │ ├── CalendarHeader.jsx
│ │ ├── CalendarCell.jsx
│ │ ├── EventsList.jsx
│ │ ├── HolidaysList.jsx
│ │ └── SidebarMonths.jsx
│ │
│ ├── data/
│ │ ├── events.json
│ │ └── holidays.json
│ │
│ ├── App.jsx
│ └── index.js
│
│── package.json
└── README.md
