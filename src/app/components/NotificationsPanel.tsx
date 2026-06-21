import { motion, AnimatePresence } from "motion/react";
import { Bell, CheckCircle2, X } from "lucide-react";
import { useState, useEffect } from "react";

export function NotificationsPanel({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/notifications/", {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (res.ok) {
        setNotifications(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const markRead = async (id: number) => {
    try {
      await fetch(`http://localhost:8000/api/notifications/${id}/read`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 right-8 w-96 bg-white rounded-2xl shadow-2xl border border-purple-100 z-50 overflow-hidden"
          >
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-semibold flex items-center gap-2">
                <Bell className="w-4 h-4 text-purple-600" />
                Notifications
              </h3>
              <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">
                  No notifications yet.
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {notifications.map((notif, i) => (
                    <div key={i} className={`p-4 ${notif.is_read ? 'bg-white' : 'bg-purple-50/50'}`}>
                      <div className="flex justify-between items-start mb-1">
                        <h4 className={`text-sm ${notif.is_read ? 'text-gray-700' : 'font-semibold text-gray-900'}`}>{notif.title}</h4>
                        {!notif.is_read && (
                          <button onClick={() => markRead(notif.id)} className="text-purple-600 hover:bg-purple-100 p-1 rounded-full transition-colors" title="Mark as read">
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2">{notif.message}</p>
                      <div className="text-[10px] text-gray-400 mt-2">
                        {new Date(notif.sent_at).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
