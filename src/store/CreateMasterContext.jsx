// import { createContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export const adminContext = createContext();

// const StoreContext = ({ children }) => {
//   const [department, setDepartments] = useState([]);
//   const [threads, setThreads] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [departmentsSingle, setDepartmentsSingle] = useState([]);
//   const [departmentHeads, setDepartmentHeads] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [districtHeads, setDistrictHeads] = useState([]);
//   const [blocks, setBlocks] = useState([]);
//   const [blockHeads, setBlockHeads] = useState([]);
//   const [coOperators, setCoOperators] = useState([]);
//   const [threadsAdmin, setThreadsAdmin] = useState([]);
//   const [isAuthenticated, setIsAuthenticated] = useState(
//     !!localStorage.getItem("adminToken")
//   );
//   const [role, setRole] = useState(() => {
//     return localStorage.getItem("userRole") || null;
//   });
//   // const token = localStorage.getItem("adminToken");

//   const API_URL = import.meta.env.VITE_BACKEND_API_URL;

//   // admin login
//   const adminLogin = async (email, password) => {
//     setLoading(true);
//     try {
//       const res = await axios.post(`${API_URL}/api/admin/login`, {
//         departmentHeadEmail: email,
//         departmentHeadPassword: password,
//       });

//       // Save token in localStorage
//       localStorage.setItem("adminToken", res.data.token);
//       localStorage.setItem("userRole", "admin");

//       setIsAuthenticated(true);
//       setRole("admin");
//       setLoading(false);

//       toast.success("Login successful", {
//         position: "top-right",
//         autoClose: 1500,
//       });

//       return { success: true, data: res.data.data };
//     } catch (err) {
//       setLoading(false);
//       setIsAuthenticated(false);
//       return {
//         success: false,
//         message: err.response?.data?.message || "Login failed",
//       };
//     }
//   };

//   //Admin Logout
//   const Adminlogout = () => {
//     localStorage.removeItem("adminToken");
//     localStorage.removeItem("userRole");
//     setIsAuthenticated(false);
//     setRole(null);
//     toast.info("Logged out", { position: "top-right", autoClose: 1500 });
//   };

//   //fetch Admin Threads
//   // fetchAdminThreads function
//   const fetchAdminThreads = async () => {
//     setLoading(true);
//     try {
//       // token ko yaha le lo
//       const token = localStorage.getItem("adminToken");
//       if (!token) throw new Error("Admin token not found");

//       const res = await axios.get(`${API_URL}/api/admin/threads`, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (res.data.success) {
//         setThreadsAdmin(res.data.threads);
//       }
//     } catch (err) {
//       console.error("Error fetching admin threads:", err);
//       toast.error("Failed to fetch threads");
//     } finally {
//       setLoading(false);
//     }
//   };

//   //  Department create
//   const createDepartment = async (
//     departmentName,
//     departmentHeadName,
//     departmentHeadEmail,
//     departmentHeadPassword,
//     state = "Chhattisgarh"
//   ) => {
//     if (
//       !departmentName ||
//       !departmentHeadName ||
//       !departmentHeadEmail ||
//       !departmentHeadPassword
//     ) {
//       toast.error("All fields are required", {
//         position: "top-right",
//         autoClose: 3000,
//       });
//       return;
//     }

//     try {
//       setLoading(true);

//       const { data } = await axios.post(
//         `${API_URL}/api/admin`,
//         {
//           departmentName,
//           departmentHeadName,
//           departmentHeadEmail,
//           departmentHeadPassword,
//           state,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );

//       if (data.success) {
//         setDepartments((prev) => [...prev, data.data]);
//         toast.success(data.message, {
//           position: "top-right",
//           autoClose: 3000,
//         });
//       } else {
//         toast.error(data.message, {
//           position: "top-right",
//           autoClose: 3000,
//         });
//       }
//     } catch (error) {
//       console.error("Error saving admin:", error);
//       toast.error(
//         error.response?.data?.message ||
//           "Something went wrong. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   //  Fetch all departments
//   const fetchDepartments = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_URL}/api/admin`, {
//         headers: { "Content-Type": "application/json" },
//       });

//       if (res.data.success) {
//         setDepartments(res.data.data);
//       } else {
//         toast.error(res.data?.message || "Failed to load departments.");
//       }
//     } catch (error) {
//       console.error("Error fetching departments:", error);
//       toast.error("Failed to fetch departments. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   //  Create Thread
//   const createThread = async (threadData) => {
//     try {
//       setLoading(true);
//       const res = await axios.post(`${API_URL}/api/threads`, threadData);

//       if (res.data.success) {
//         setThreads((prev) => [res.data.data, ...prev]);
//         toast.success("Thread created successfully!");
//       }
//       return res.data.data;
//     } catch (error) {
//       console.error("Error creating thread:", error);
//       toast.error(error.response?.data?.message || "Failed to create thread");
//       throw error;
//     } finally {
//       setLoading(false);
//     }
//   };

//   //  Fetch all threads
//   const fetchThread = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get(`${API_URL}/api/threads`, {
//         headers: { "Content-Type": "application/json" },
//       });

//       if (res.data.success) {
//         setThreads(res.data.data);
//       } else {
//         toast.error(res.data?.message || "Failed to load threads.");
//       }
//     } catch (error) {
//       console.error("Error fetching threads:", error);
//       toast.error("Failed to fetch threads. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create new department
//   const addDepartment = async (departmentName) => {
//     try {
//       const res = await axios.post(`${API_URL}/api/departments`, {
//         departmentName,
//       });
//       setDepartments((prev) => [...prev, res.data.data]);
//       toast.success("Department created successfully");
//       return true;
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Error creating department");
//     }
//   };

//   // Fetch all departments
//   const fetchDepartmentsSingle = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${API_URL}/api/departments`);
//       setDepartmentsSingle(res.data.data);
//       setLoading(false);
//     } catch (error) {
//       setLoading(false);
//       toast.error(
//         error.response?.data?.message || "Error fetching departments"
//       );
//     }
//   };

//   // Create / Assign Department Head
//   const assignDepartmentHead = async (data) => {
//     try {
//       setLoading(true);
//       const res = await axios.post(`${API_URL}/api/departments-head`, data);
//       toast.success("Department Head assigned successfully");

//       // update local state
//       setDepartmentHeads((prev) => [...prev, res.data.data]);
//       return true;
//     } catch (error) {
//       console.error("Error assigning department head:", error);
//       toast.error(
//         error.response?.data?.message || "Failed to assign Department Head"
//       );
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get All Department Heads
//   const getDepartmentHeads = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${API_URL}/api/departments-head`);
//       setDepartmentHeads(res.data.data || []);
//     } catch (error) {
//       console.error("Error fetching department heads:", error);
//       toast.error("Failed to fetch department heads");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create new district
//   const createDistrict = async (formData) => {
//     try {
//       const res = await axios.post(`${API_URL}/api/districts`, formData);
//       toast.success("District created successfully");
//       setDistricts((prev) => [...prev, res.data.data]);
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to create district");
//     }
//   };

//   // Get all districts
//   const getDistricts = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${API_URL}/api/districts`);
//       setDistricts(res.data.data);
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to fetch districts");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Assign or update District Head
//   const assignDistrictHead = async (data) => {
//     try {
//       setLoading(true);
//       const res = await axios.post(`${API_URL}/api/district-head`, data);
//       setDistrictHeads((prev) => [...prev, res.data.data]);
//       toast.success("District Head assigned successfully");
//       return true;
//     } catch (error) {
//       console.error("Error assigning district head:", error);
//       toast.error(
//         error.response?.data?.message || "Failed to assign District Head"
//       );
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create new block
//   const createBlock = async (data) => {
//     try {
//       setLoading(true);
//       const res = await axios.post(`${API_URL}/api/blocks`, data);
//       setBlocks((prev) => [...prev, res.data.data]);
//       toast.success("Block created successfully!");
//       return true;
//     } catch (error) {
//       console.error("Error creating block:", error);
//       toast.error(error.response?.data?.message || "Failed to create block!");
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch all blocks
//   const getBlocks = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${API_URL}/api/blocks`);
//       setBlocks(res.data.data || []);
//     } catch (error) {
//       console.error("Error fetching blocks:", error);
//       toast.error("Failed to fetch blocks!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Assign Block Head
//   const assignBlockHead = async (data) => {
//     try {
//       setLoading(true);
//       const res = await axios.post(`${API_URL}/api/blocks-head`, data);
//       setBlockHeads((prev) => [...prev, res.data.data]);
//       toast.success("Block Head assigned successfully!");
//       return true;
//     } catch (error) {
//       console.error("Error assigning block head:", error);
//       toast.error(
//         error.response?.data?.message || "Failed to assign Block Head"
//       );
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create Co-Operator
//   const createCoOperator = async (data) => {
//     try {
//       setLoading(true);
//       const res = await axios.post(`${API_URL}/api/co-operators`, data);
//       setCoOperators((prev) => [...prev, res.data.data]);
//       toast.success("Co-Operator created successfully!");
//       return true;
//     } catch (error) {
//       console.error("Error creating co-operator:", error);
//       toast.error(
//         error.response?.data?.message || "Failed to create co-operator"
//       );
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const role = localStorage.getItem("userRole");
//     const adminToken = localStorage.getItem("adminToken");

//     if (role === "admin" && adminToken) {
//       setIsAuthenticated(true);
//       setRole(role);
//     } else {
//       setIsAuthenticated(false);
//       setRole(null);
//     }

//     fetchDepartments();
//     fetchThread();
//     fetchDepartmentsSingle();
//     getDepartmentHeads();
//     getDistricts();
//     getBlocks();
//   }, []);

//   return (
//     <adminContext.Provider
//       value={{
//         adminLogin,
//         Adminlogout,
//         fetchAdminThreads,
//         threadsAdmin,
//         role,
//         department,
//         createDepartment,
//         assignDepartmentHead,
//         departmentHeads,
//         createDistrict,
//         getDistricts,
//         loading,
//         fetchDepartments,
//         assignDistrictHead,
//         districtHeads,
//         districts,
//         createBlock,
//         blocks,
//         getBlocks,
//         assignBlockHead,
//         blockHeads,
//         createCoOperator,
//         coOperators,
//         createThread,
//         fetchThread,
//         addDepartment,
//         fetchDepartmentsSingle,
//         departmentsSingle,
//         threads,
//         isAuthenticated,
//         setIsAuthenticated,
//       }}
//     >
//       {children}
//     </adminContext.Provider>
//   );
// };

// export default StoreContext;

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
      const res = await axios.post(`${API_URL}/api/admin/login`, {
        departmentHeadEmail: email,
        departmentHeadPassword: password,
      });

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
