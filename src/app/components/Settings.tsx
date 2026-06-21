import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function Settings({ userSettings, onUpdate }: { userSettings: any, onUpdate: () => void }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    age: "",
    gender: "",
    phone_number: "",
    whatsapp_number: "",
    telegram_chat_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (userSettings) {
      setFormData({
        username: userSettings.username || "",
        email: userSettings.email || "",
        age: userSettings.age?.toString() || "",
        gender: userSettings.gender || "",
        phone_number: userSettings.phone_number || "",
        whatsapp_number: userSettings.whatsapp_number || "",
        telegram_chat_id: userSettings.telegram_chat_id || "",
      });
    }
  }, [userSettings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const payload: any = { ...formData, is_first_login: false };
      if (payload.age) payload.age = parseInt(payload.age, 10);

      const res = await fetch("http://localhost:8000/api/users/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setSuccess(true);
        onUpdate();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-purple-100 max-w-2xl mx-auto">
      <h2 className="text-2xl mb-6 font-semibold">Account Profile</h2>
      {success && (
        <div className="bg-green-50 text-green-600 p-3 rounded-lg mb-6 text-sm">
          Settings saved successfully!
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Username</label>
            <input 
              type="text" 
              value={formData.username} 
              onChange={e => setFormData({ ...formData, username: e.target.value })} 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400" 
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Email</label>
            <input 
              type="email" 
              value={formData.email} 
              onChange={e => setFormData({ ...formData, email: e.target.value })} 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400" 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Age</label>
            <input 
              type="number" 
              value={formData.age} 
              onChange={e => setFormData({ ...formData, age: e.target.value })} 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400" 
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Gender</label>
            <select 
              value={formData.gender} 
              onChange={e => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400"
            >
              <option value="">Select...</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Phone Number</label>
            <input 
              type="tel" 
              value={formData.phone_number} 
              onChange={e => setFormData({ ...formData, phone_number: e.target.value })} 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400" 
              placeholder="e.g. +919876543210"
            />
            <p className="text-xs text-gray-400 mt-1">Must include country code (e.g. +91). Used for SMS alerts if configured.</p>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">WhatsApp Number</label>
            <input 
              type="tel" 
              value={formData.whatsapp_number} 
              onChange={e => setFormData({ ...formData, whatsapp_number: e.target.value })} 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400" 
              placeholder="e.g. +919876543210"
            />
            <p className="text-xs text-gray-400 mt-1">Use this number to receive deadline and event reminders on WhatsApp.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Telegram Chat ID</label>
            <input 
              type="text" 
              value={formData.telegram_chat_id} 
              onChange={e => setFormData({ ...formData, telegram_chat_id: e.target.value })} 
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400" 
              placeholder="Enter your Telegram chat ID, not the bot token"
            />
            <p className="text-xs text-gray-400 mt-1">This should be your Telegram chat ID or channel ID, not the bot token.</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-xl shadow-lg mt-6"
        >
          {loading ? "Saving..." : "Save Profile"}
        </motion.button>
      </form>
    </div>
  );
}
