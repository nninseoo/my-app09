import { useState } from "react";
import "./App.css";

const days = ["일", "월", "화", "수", "목", "금", "토"];

export default function CalendarApp() {
  // --- 상태 관리 ---
  const [currentDate, setCurrentDate] = useState(new Date()); // 달력에 표시되는 기준 월
  const [selectedDate, setSelectedDate] = useState(new Date()); // 사용자가 클릭한 날짜
  const [input, setInput] = useState(""); // 입력창 상태
  const [events, setEvents] = useState([]); // 전체 일정 목록

  // --- 날짜 관련 변수 계산 ---
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  // --- 유틸리티 함수 ---
  const formatDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const isSameDate = (a, b) => {
    if (!a || !b) return false;
    return formatDate(a) === formatDate(b);
  };

  const selectedDateKey = formatDate(selectedDate);

  // --- 달력 배열 생성 로직 ---
  const dates = [];
  for (let i = 0; i < firstDay; i++) dates.push(null);
  for (let d = 1; d <= lastDate; d++) dates.push(d);
  while (dates.length % 7 !== 0) dates.push(null);

  const weeks = [];
  for (let i = 0; i < dates.length; i += 7) {
    weeks.push(dates.slice(i, i + 7));
  }

  // --- 핸들러 함수 ---
  const changeMonth = (offset) => {
    setCurrentDate(new Date(year, month + offset, 1));
  };

  const handleDateClick = (day) => {
    if (!day) return;
    setSelectedDate(new Date(year, month, day));
  };

  const hasEvent = (day) => {
    if (!day) return false;
    const key = formatDate(new Date(year, month, day));
    return events.some((event) => event.date === key);
  };

  const addEvent = () => {
    if (!input.trim()) return;

    const newEvent = {
      id: Date.now(),
      date: selectedDateKey,
      text: input,
      done: false,
    };

    setEvents([...events, newEvent]);
    setInput("");
  };

  const toggleDone = (id) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, done: !event.done } : event
      )
    );
  };

  const deleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  // --- 일정 그룹화 (같은 날짜끼리 묶기) ---
  const groupedEvents = events.reduce((groups, event) => {
    if (!groups[event.date]) {
      groups[event.date] = [];
    }
    groups[event.date].push(event);
    return groups;
  }, {});

  // --- 렌더링 ---
  return (
    <div className="app">
      <h1 className="title">김민서의 일정관리 앱</h1>

      <div className="layout">
        {/* 왼쪽: 달력 및 입력 영역 */}
        <section className="left-panel">
          <div className="calendar-header">
            <button className="nav-btn" onClick={() => changeMonth(-1)}>◀</button>
            <h2>
              {year}년 {month + 1}월
            </h2>
            <button className="nav-btn" onClick={() => changeMonth(1)}>▶</button>
          </div>

          <table className="calendar-table">
            <thead>
              <tr>
                {days.map((day) => (
                  <th key={day}>{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, weekIndex) => (
                <tr key={weekIndex}>
                  {week.map((day, dayIndex) => {
                    const currentIterationDate = day ? new Date(year, month, day) : null;
                    const isToday = day && isSameDate(new Date(), currentIterationDate);
                    const isSelected = day && isSameDate(selectedDate, currentIterationDate);

                    return (
                      <td
                        key={dayIndex}
                        onClick={() => handleDateClick(day)}
                        className={`
                          ${day ? "clickable" : ""}
                          ${isToday ? "today" : ""}
                          ${isSelected ? "selected" : ""}
                        `}
                      >
                        {day && <span>{day}</span>}
                        {hasEvent(day) && <div className="event-dot" />}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="input-box">
            <h3>선택 날짜: {selectedDateKey}</h3>
            <div className="input-row">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addEvent();
                }}
                placeholder="일정을 입력하세요"
              />
              <button className="primary-btn" onClick={addEvent}>추가</button>
              <button className="secondary-btn" onClick={() => setInput("")}>다시</button>
            </div>
          </div>
        </section>

        {/* 오른쪽: 일정 목록 영역 */}
        <section className="right-panel">
          <h2>입력한 일정</h2>

          {events.length === 0 ? (
            <p className="empty">등록된 일정이 없습니다.</p>
          ) : (
            <div className="events-container">
              {Object.entries(groupedEvents)
                .sort(([dateA], [dateB]) => new Date(dateA) - new Date(dateB)) // 날짜순 정렬
                .map(([date, dateEvents]) => (
                <div key={date} className="date-group">
                  <h3 className="date-title">{date}</h3>
                  <ul className="event-list">
                    {dateEvents.map((event) => (
                      <li key={event.id} className="event-item">
                        <button
                          className={event.done ? "check-btn checked" : "check-btn"}
                          onClick={() => toggleDone(event.id)}
                        >
                          {event.done ? "✓" : ""}
                        </button>
                        
                        <div className="event-content">
                          <p className={event.done ? "done-text" : ""}>
                            {event.text}
                          </p>
                        </div>

                        <button
                          className="delete-btn"
                          onClick={() => deleteEvent(event.id)}
                        >
                          삭제
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}