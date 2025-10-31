

import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// const token = localStorage.getItem("adminToken");
import { jwtDecode } from "jwt-decode";

let adminEmail = null;
try {
  const token = localStorage.getItem("adminToken");
  if (token && typeof token === "string") {
    const decoded = jwtDecode(token);
    adminEmail =
      decoded?.departmentHeadEmail || decoded?.districtHeadEmail || null;
  }
} catch (error) {
  console.warn("⚠️ Invalid or missing token:", error.message);
}

export const adminContext = createContext();

const StoreContext = ({ children }) => {
  const [threadsAdmin, setThreadsAdmin] = useState([]);
  const [adminMessages, setAdminMessages] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("adminToken")
  );
  const [role, setRole] = useState(localStorage.getItem("userRole") || null);

  // 🔔 Notifications
  const [unreadCounts, setUnreadCounts] = useState({}); // {threadId: count}
  const [totalUnread, setTotalUnread] = useState(0);

  const API_URL = import.meta.env.VITE_BACKEND_API_URL;

  /* ==========================================
     ✅ ADMIN AUTH FUNCTIONS
  ========================================== */
  const adminLogin = async (email, password) => {
    setLoading(true);
    try {
      const res = await axios.post(
        `${API_URL}/api/admin/login`,
        {
          departmentHeadEmail: email,
          departmentHeadPassword: password,
        },
        {
          withCredentials: true, // Add this
        }
      );

      localStorage.setItem("adminToken", res.data.token);
      localStorage.setItem("userRole", "admin");

      setIsAuthenticated(true);
      setRole("admin");

      toast.success("Login successful", { autoClose: 1500 });
      return { success: true, data: res.data.data };
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
      setIsAuthenticated(false);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const Adminlogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("userRole");
    setIsAuthenticated(false);
    setRole(null);
    setUnreadCounts({});
    toast.info("Logged out", { autoClose: 1500 });
  };

  /* ==========================================
     ✅ FETCH THREADS (with unseen counts)
  ========================================== */
  const fetchAdminThreads = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) throw new Error("Admin token not found");

      const res = await axios.get(
        `${API_URL}/api/admin/threads/getAdminThreads`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.success) {
        setThreadsAdmin(res.data.threads);
        // Thread unseen counts update ke liye (backend me seenBy logic)
        await updateUnreadCounts(res.data.threads);
      } else {
        toast.error(res.data.message || "Failed to load threads");
      }
    } catch (err) {
      console.error("Error fetching admin threads:", err);
      toast.error("Failed to fetch threads");
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================
     ✅ FETCH MESSAGES
  ========================================== */
  const fetchAdminMessages = async (threadId) => {
    const token = localStorage.getItem("adminToken");
    if (!threadId) return;
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(`${API_URL}/api/admin/messages/${threadId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        setAdminMessages((prev) => ({
          ...prev,
          [threadId]: res.data.messages,
        }));
        // Mark as seen once thread is opened
        await markMessagesAsSeen(threadId);
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError(err.response?.data?.message || "Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================
     ✅ SEND MESSAGE
  ========================================== */
  const sendAdminMessage = async (threadId, text, file = null) => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) throw new Error("Admin token missing");

      const formData = new FormData();
      formData.append("threadId", threadId);
      formData.append("text", text);
      if (file) formData.append("file", file);

      const res = await axios.post(
        `${API_URL}/api/admin/messages/sendAdminMessage`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        toast.success("Message sent!");
        setAdminMessages((prev) => ({
          ...prev,
          [threadId]: [...(prev[threadId] || []), res.data.message],
        }));
        return true;
      } else {
        toast.error(res.data.message || "Failed to send message");
        return false;
      }
    } catch (err) {
      console.error("Error sending message:", err);
      toast.error(err.response?.data?.message || "Failed to send message");
      return false;
    }
  };

  /* ==========================================
     👁️ MARK MESSAGES AS SEEN
  ========================================== */
  const markMessagesAsSeen = async (threadId) => {
    try {
      const token = localStorage.getItem("adminToken");
      const { data } = await axios.put(
        `${API_URL}/api/admin/messages/seen/${threadId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (data.success) {
        console.log(
          `✅ ${data.updated} messages marked as seen for thread:`,
          threadId
        );

        // 🔁 Locally reset unread count only if backend confirms
        setUnreadCounts((prev) => {
          const updated = { ...prev };
          delete updated[threadId];
          updateTotalUnread(updated);
          return updated;
        });
      } else {
        console.warn("⚠️ Backend did not mark messages as seen:", data.message);
      }
    } catch (err) {
      console.error("❌ Error marking messages as seen:", err);
    }
  };

  /* ==========================================
     🔔 UNREAD COUNT LOGIC
  ========================================== */
  const updateUnreadCounts = async (threads) => {
    try {
      const token = localStorage.getItem("adminToken");
      const counts = {};

      for (const thread of threads) {
        const res = await axios.get(
          `${API_URL}/api/admin/messages/${thread._id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (res.data.success) {
          const unseen = res.data.messages.filter(
            (msg) => !msg.seenBy?.includes(adminEmail)
          );
          counts[thread._id] = unseen.length;
        }
      }

      setUnreadCounts(counts);
      updateTotalUnread(counts);
    } catch (err) {
      console.error("Error updating unread counts:", err);
    }
  };

  const updateTotalUnread = (counts) => {
    const total = Object.values(counts).reduce((acc, val) => acc + val, 0);
    setTotalUnread(total);
  };

  /* ==========================================
     🧩 LOCAL HELPERS
  ========================================== */
  const addMessageToThread = (threadId, message) => {
    setAdminMessages((prev) => ({
      ...prev,
      [threadId]: [...(prev[threadId] || []), message],
    }));
    // Increment unread if not currently open
    setUnreadCounts((prev) => ({
      ...prev,
      [threadId]: (prev[threadId] || 0) + 1,
    }));
    updateTotalUnread({
      ...unreadCounts,
      [threadId]: (unreadCounts[threadId] || 0) + 1,
    });
  };

  /* ==========================================
     🔁 AUTO FETCH THREADS (polling for notifications)
  ========================================== */
  useEffect(() => {
    if (isAuthenticated && role === "admin") {
      fetchAdminThreads();
      const interval = setInterval(fetchAdminThreads, 15000); // every 15 seconds
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, role]);

  /* ==========================================
     🧩 CHECK LOGIN ON MOUNT
  ========================================== */
  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const adminToken = localStorage.getItem("adminToken");

    if (role === "admin" && adminToken) {
      setIsAuthenticated(true);
      setRole("admin");
    } else {
      setIsAuthenticated(false);
      setRole(null);
    }
  }, []);

  /* ==========================================
     ✅ PROVIDER EXPORT
  ========================================== */
  return (
    <adminContext.Provider
      value={{
        adminLogin,
        Adminlogout,
        fetchAdminThreads,
        threadsAdmin,
        fetchAdminMessages,
        sendAdminMessage,
        markMessagesAsSeen,
        adminMessages,
        setAdminMessages,
        addMessageToThread,
        isAuthenticated,
        setIsAuthenticated,
        role,
        loading,
        unreadCounts, // per thread
        totalUnread, // overall count
      }}
    >
      {children}
    </adminContext.Provider>
  );
};

export default StoreContext;
