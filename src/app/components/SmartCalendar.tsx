import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Clock, Plus, Trash2 } from "lucide-react";

interface Event {
  id: int;
  title: string;
  date: string;
  time: string;
}

export function SmartCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [events, setEvents] = useState<Event[]>([]);
  
  // Modal state
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventTime, setNewEventTime] = useState("");

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/calendar/", {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (res.ok) {
        const data = await res.json();
        setEvents(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addEvent = async () => {
    if (!newEventTitle || !newEventTime) return;
    
    // Convert selectedDate to YYYY-MM-DD local time
    const year = selectedDate.getFullYear();
    const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const day = String(selectedDate.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    try {
      const res = await fetch("http://localhost:8000/api/calendar/", {
        method: "POST",
        headers: { 
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: newEventTitle,
          date: dateStr,
          time: newEventTime
        })
      });
      if (res.ok) {
        setShowAddEvent(false);
        setNewEventTitle("");
        setNewEventTime("");
        fetchEvents();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const removeEvent = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8000/api/calendar/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (res.ok) {
        fetchEvents();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startingDay = new Date(year, month, 1).getDay();
    
    return { daysInMonth, startingDay };
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: startingDay }, (_, i) => i);

  const nextMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    setCurrentDate(newDate);
    setSelectedDate(newDate);
  };

  const prevMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    setCurrentDate(newDate);
    setSelectedDate(newDate);
  };

  const isSameDay = (d1: Date, year: number, month: number, day: number) => {
    return d1.getDate() === day && d1.getMonth() === month && d1.getFullYear() === year;
  };

  // Get events for the currently selected date
  const selectedYear = selectedDate.getFullYear();
  const selectedMonth = String(selectedDate.getMonth() + 1).padStart(2, '0');
  const selectedDay = String(selectedDate.getDate()).padStart(2, '0');
  const selectedDateStr = `${selectedYear}-${selectedMonth}-${selectedDay}`;
  
  const eventsForSelectedDate = events.filter(e => e.date.split('T')[0] === selectedDateStr);

  return (
    <div className="flex gap-6 h-full">
      {/* Calendar View */}
      <div className="flex-1 bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">
            {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </h2>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-4 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-400">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-4 flex-1">
          {blanks.map(blank => (
            <div key={`blank-${blank}`} className="p-4 rounded-2xl bg-gray-50/50" />
          ))}
          {days.map(day => {
            const isSelected = isSameDay(selectedDate, currentDate.getFullYear(), currentDate.getMonth(), day);
            const isToday = isSameDay(new Date(), currentDate.getFullYear(), currentDate.getMonth(), day);
            
            // Check if this specific day has events
            const dayDateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasEvents = events.some(e => e.date === dayDateStr);

            return (
              <motion.button
                key={day}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                className={`relative p-4 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all
                  ${isSelected ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' : 
                    isToday ? 'bg-purple-50 text-purple-600 font-bold' : 
                    'hover:bg-gray-50 text-gray-700'}`}
              >
                <span className="text-lg">{day}</span>
                {hasEvents && (
                  <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-purple-500'}`} />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Right Panel: Events & Deadlines */}
      <div className="w-96 flex flex-col gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-800">
              Events for {selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </h3>
            <button 
              onClick={() => setShowAddEvent(true)}
              className="p-2 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {eventsForSelectedDate.length === 0 ? (
              <div className="text-center text-gray-400 mt-10">
                <p>No events scheduled.</p>
                <p className="text-sm mt-1">Click + to add a new event</p>
              </div>
            ) : (
              eventsForSelectedDate.map(event => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl border border-gray-100 hover:border-purple-200 transition-all bg-white group flex justify-between items-start"
                >
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">{event.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4 text-purple-400" />
                      {event.time}
                    </div>
                  </div>
                  <button 
                    onClick={() => removeEvent(event.id)}
                    className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Modal for adding events */}
        <AnimatePresence>
          {showAddEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
              >
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Calendar Event</h2>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                    <input
                      type="text"
                      value={newEventTitle}
                      onChange={e => setNewEventTitle(e.target.value)}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400"
                      placeholder="e.g., Physics Midterm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input
                      type="time"
                      value={newEventTime}
                      onChange={e => setNewEventTime(e.target.value)}
                      className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowAddEvent(false)}
                    className="flex-1 py-3 rounded-xl border border-gray-200 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={addEvent}
                    className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition-colors"
                  >
                    Save Event
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
