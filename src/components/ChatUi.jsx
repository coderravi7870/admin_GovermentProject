import { useState, useRef, useEffect, useContext } from "react";
import {
  X,
  Send,
  Paperclip,
  MoreVertical,
  Search,
  Users,
  ChevronDown,
  Download,
  File,
  Image,
  Video,
} from "lucide-react";
import { adminContext } from "../store/CreateMasterContext";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useCallback } from "react";

const ChatUi = ({ thread, onClose }) => {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMembersDropdownOpen, setIsMembersDropdownOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(-1);
  const [highlightedMessageId, setHighlightedMessageId] = useState(null);
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  const messagesEndRef = useRef(null);
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);
  const messageRefs = useRef({});
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const {
    fetchAdminThreads,
    loading,
    addMessageToThread,
    fetchAdminMessages,
    adminMessages,
    markMessagesAsSeen,
  } = useContext(adminContext);

  // const token = localStorage.getItem("adminToken");
  const token = localStorage.getItem("adminToken");
  let currentUserEmail = null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      currentUserEmail = decoded.departmentHeadEmail || decoded.email;
      // console.log("Decoded admin email:", currentUserEmail);
    } catch (err) {
      console.error("Token decode error:", err);
    }
  }
  // const currentUser = JSON.parse(localStorage.getItem("admin") || "{}");

  // Get messages for current thread and determine if they're from current user
  // const currentUser = JSON.parse(localStorage.getItem("admin") || "{}");

  const messages = (adminMessages[thread?._id] || []).map((msg) => {
    const isUser =
      msg.sender?.toLowerCase() === currentUserEmail?.toLowerCase();

    // console.log(
    //   "Message:",
    //   msg.text,
    //   "sender:",
    //   msg.sender,
    //   "currentUserEmail:",
    //   currentUserEmail,
    //   "isUser:",
    //   isUser
    // );

    const isUnseen = !msg.seenBy?.includes(currentUserEmail); // <-- change: check unseen messages
    return { ...msg, isUser, isUnseen }; // <-- change: add isUnseen property
  });

  const API_URL = import.meta.env.VITE_BACKEND_API_URL;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMembersDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120
      )}px`;
    }
  }, [message]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Search functionality
  // 1️⃣ Filter messages when the searchQuery changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      if (searchResults.length > 0) setSearchResults([]);
      if (highlightedMessageId) setHighlightedMessageId(null);
      return;
    }

    // Only filter once per query, avoid loops
    const lower = searchQuery.toLowerCase();
    const results = messages.filter((msg) =>
      msg.text?.toLowerCase().includes(lower)
    );

    // Only update state if results actually changed
    const sameResults =
      results.length === searchResults.length &&
      results.every((r, i) => r._id === searchResults[i]?._id);

    if (!sameResults) {
      setSearchResults(results);
      setCurrentSearchIndex(results.length > 0 ? 0 : -1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]); // ✅ depend only on searchQuery (not messages!)

  // 2️⃣ Scroll only when currentSearchIndex or searchResults change
  useEffect(() => {
    if (searchResults.length > 0 && currentSearchIndex >= 0) {
      const currentMessage = searchResults[currentSearchIndex];
      const messageId = currentMessage._id || currentMessage.id;

      // avoid useless state updates
      if (messageId !== highlightedMessageId) {
        setHighlightedMessageId(messageId);
        scrollToMessage(messageId);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSearchIndex, searchResults]); // ✅ limited deps

  // 3️⃣ Memoized scroll function
  const scrollToMessage = useCallback((messageId) => {
    if (!messageId) return;
    const el = messageRefs.current?.[messageId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // const scrollToMessage = (messageId) => {
  //   const messageElement = messageRefs.current[messageId];
  //   if (messageElement) {
  //     messageElement.scrollIntoView({
  //       behavior: "smooth",
  //       block: "center",
  //     });
  //   }
  // };

  // Format time function
  const formatTime = (timestamp) => {
    if (!timestamp) return "";

    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    if (isToday) {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    }
  };

  // Handle file selection with preview
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);

      // Create preview for images
      if (selectedFile.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFilePreview(e.target.result);
        };
        reader.readAsDataURL(selectedFile);
      } else {
        setFilePreview(null);
      }
    }
  };

  // Remove file
  const removeFile = () => {
    setFile(null);
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Main send function - handles text, file, or both
  const handleSend = async () => {
    if (!message.trim() && !file) return;

    const formData = new FormData();
    formData.append("threadId", thread._id);

    if (message.trim()) {
      formData.append("text", message);
    }

    if (file) {
      formData.append("file", file);
    }

    try {
      const res = await axios.post(
        `${API_URL}/api/admin/messages/sendAdminMessage`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        const backendMessage = res.data.data; // ✅ actual message object

        const newMessage = {
          ...backendMessage,
          isUser: true,
          seenBy: [currentUserEmail],
          timestamp: backendMessage.createdAt || new Date().toISOString(),
        };

        // ✅ Add this message in your context correctly
        addMessageToThread(thread._id, newMessage);

        // Reset input fields
        setMessage("");
        setFile(null);
        setFilePreview(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        if (textareaRef.current) {
          textareaRef.current.style.height = "auto";
        }
      } else {
        console.error("Message send failed:", res.data.message);
      }
    } catch (err) {
      console.error("Send message failed:", err);
    }
  };

  useEffect(() => {
    if (thread?._id) {
      fetchAdminMessages(thread._id);
      markMessagesAsSeen(thread._id);
    }
  }, [thread]);

  // Auto-scroll to first unseen message or bottom
  useEffect(() => {
    const firstUnseen = messages.find((msg) => msg.isUnseen);
    if (firstUnseen) scrollToMessage(firstUnseen._id || firstUnseen.id);
    // <-- change: scroll to first unseen
    else scrollToBottom();
  }, [messages]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setSearchQuery("");
      setSearchResults([]);
      setCurrentSearchIndex(-1);
      setHighlightedMessageId(null);
    }
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === "Escape") {
      setIsSearchOpen(false);
      setSearchQuery("");
      setSearchResults([]);
      setCurrentSearchIndex(-1);
      setHighlightedMessageId(null);
    } else if (e.key === "Enter" && searchResults.length > 0) {
      const nextIndex = (currentSearchIndex + 1) % searchResults.length;
      setCurrentSearchIndex(nextIndex);
      setHighlightedMessageId(
        searchResults[nextIndex]._id || searchResults[nextIndex].id
      );
      scrollToMessage(
        searchResults[nextIndex]._id || searchResults[nextIndex].id
      );
    }
  };

  const handleSearchNavigation = (direction) => {
    if (searchResults.length === 0) return;

    let newIndex;
    if (direction === "next") {
      newIndex = (currentSearchIndex + 1) % searchResults.length;
    } else {
      newIndex =
        (currentSearchIndex - 1 + searchResults.length) % searchResults.length;
    }

    setCurrentSearchIndex(newIndex);
    setHighlightedMessageId(
      searchResults[newIndex]._id || searchResults[newIndex].id
    );
    scrollToMessage(searchResults[newIndex]._id || searchResults[newIndex].id);
  };

  const toggleMembersDropdown = () => {
    setIsMembersDropdownOpen(!isMembersDropdownOpen);
  };

  // Highlight text in message
  function highlightText(text, searchTerm) {
    if (!searchTerm) return text;

    // Escape special regex chars like ( ) [ ] { } ? * + etc.
    const escapedSearch = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(`(${escapedSearch})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-yellow-300 text-black font-semibold">
          {part}
        </span>
      ) : (
        part
      )
    );
  }

  // Get file icon based on file type
  const getFileIcon = (fileType, fileName) => {
    if (!fileType && fileName) {
      // Fallback based on file extension
      if (fileName.match(/\.(jpg|jpeg|png|gif|webp)$/i))
        return <Image size={20} />;
      if (fileName.match(/\.(mp4|avi|mov|mkv)$/i)) return <Video size={20} />;
      if (fileName.match(/\.(pdf)$/i)) return <File size={20} />;
      if (fileName.match(/\.(doc|docx)$/i)) return <File size={20} />;
      if (fileName.match(/\.(xls|xlsx)$/i)) return <File size={20} />;
    }

    if (fileType?.startsWith("image/")) return <Image size={20} />;
    if (fileType?.startsWith("video/")) return <Video size={20} />;
    if (fileType?.includes("pdf")) return <File size={20} />;
    if (fileType?.includes("word") || fileName?.endsWith(".docx"))
      return <File size={20} />;
    if (fileType?.includes("excel") || fileName?.endsWith(".xlsx"))
      return <File size={20} />;
    return <File size={20} />;
  };

  // Format file size
  // const formatFileSize = (bytes) => {
  //   if (!bytes) return "0 Bytes";
  //   const k = 1024;
  //   const sizes = ["Bytes", "KB", "MB", "GB"];
  //   const i = Math.floor(Math.log(bytes) / Math.log(k));
  //   return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  // };

  // Handle file download
  const handleFileDownload = (fileUrl, fileName) => {
    if (!fileUrl) return;

    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName || "download";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Check if message has file
  const hasFile = (msg) => {
    return msg.file || msg.fileUrl || msg.attachment;
  };

  // Get file data from message
  const getFileData = (msg) => {
    // Try different possible file data structures from backend
    if (msg.file) return msg.file;
    if (msg.fileUrl) {
      return {
        url: msg.fileUrl,
        fileName: msg.fileName || "File",
        fileType: msg.fileType,
        fileSize: msg.fileSize,
      };
    }
    if (msg.attachment) return msg.attachment;
    return null;
  };

  // fetch threads data
  useEffect(() => {
    fetchAdminThreads();
  }, []);

  if (!thread) return null;

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-white h-full border-l border-gray-200">
      {/* Chat Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-white/90 backdrop-blur-sm shadow-sm">
        {/* Left Section - Thread Info */}
        <div className="flex items-center gap-4">
          {/* Avatar with status indicator */}
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Thread Details */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <h2 className="font-bold text-gray-900 text-xl">
                {thread.title}
              </h2>
              <span className="px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full border border-blue-200">
                {thread.memberCount} members
              </span>
            </div>

            <div className="flex items-center gap-3 mt-2">
              {/* Online Status */}
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600 font-medium">
                  Active now
                </span>
              </div>

              {/* Separator */}
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>

              {/* Members Preview with Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={toggleMembersDropdown}
                  className="flex items-center gap-1 p-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200 group"
                >
                  <div className="flex -space-x-2">
                    {thread.memberNames &&
                      thread.memberNames.slice(0, 3).map((member, idx) => {
                        const nameStr =
                          typeof member === "string"
                            ? member
                            : member.name || "N/A";
                        return (
                          <div
                            key={idx}
                            className="w-6 h-6 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-xs text-white font-medium border-2 border-white shadow transition-transform group-hover:scale-110"
                            style={{ transitionDelay: `${idx * 100}ms` }}
                          >
                            {nameStr.charAt(0).toUpperCase()}
                          </div>
                        );
                      })}

                    {thread.memberNames && thread.memberNames.length > 3 && (
                      <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs text-gray-600 font-medium border-2 border-white shadow transition-transform group-hover:scale-110">
                        +{thread.memberNames.length - 3}
                      </div>
                    )}
                  </div>
                  <span className="text-sm text-gray-500 ml-1 group-hover:text-gray-700 transition-colors">
                    members
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform duration-200 ${
                      isMembersDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown for Members and Department Heads */}
                {isMembersDropdownOpen && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-3 z-50 animate-in fade-in-0 zoom-in-95">
                    {/* Department Heads Section */}
                    <div className="px-4 pb-2 border-b border-gray-100">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Department Heads
                      </h3>
                      <div className="space-y-2">
                        {thread.departmentHeads &&
                        thread.departmentHeads.length > 0 ? (
                          thread.departmentHeads.map((head, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-xs text-white font-medium">
                                {head.charAt(0).toUpperCase()}
                              </div>
                              <span className="text-sm text-gray-800 font-medium">
                                {head}
                              </span>
                              <div className="w-2 h-2 bg-green-400 rounded-full ml-auto"></div>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-gray-500 text-center py-2">
                            No department heads
                          </p>
                        )}
                      </div>
                    </div>

                    {/* All Members Section */}
                    <div className="px-4 pt-2">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        All Members ({thread.memberCount})
                      </h3>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {thread.memberNames &&
                          thread.memberNames.map((member, index) => {
                            // Agar member object hai to name use karo, nahi to string use karo
                            const displayName =
                              typeof member === "string" ? member : member.name;

                            return (
                              <div
                                key={index}
                                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-xs text-white font-medium">
                                  {displayName?.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-sm text-gray-700">
                                  {displayName}
                                </span>

                                {thread.departmentHeads?.some(
                                  (head) =>
                                    (typeof head === "string"
                                      ? head
                                      : head.name) === displayName
                                ) && (
                                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full ml-auto">
                                    Head
                                  </span>
                                )}
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-2">
          {/* Enhanced Search */}
          <div
            className={`flex items-center transition-all duration-300 ${
              isSearchOpen
                ? "w-80 opacity-100"
                : "w-0 opacity-0 overflow-hidden"
            }`}
          >
            <div className="relative w-full">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyPress}
                placeholder="Search in conversation..."
                className="w-full px-4 py-2.5 pr-24 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm shadow-sm transition-all"
              />
              <Search
                size={18}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />

              {/* Search Results Counter */}
              {searchQuery && searchResults.length > 0 && (
                <div className="absolute right-10 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {currentSearchIndex + 1}/{searchResults.length}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleSearchNavigation("prev")}
                      className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                      title="Previous result"
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleSearchNavigation("next")}
                      className="p-1 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                      title="Next result"
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 bg-gray-100/80 rounded-2xl p-1.5">
            {/* Search Toggle */}
            <button
              onClick={toggleSearch}
              className={`p-2.5 rounded-xl transition-all duration-200 ${
                isSearchOpen
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-blue-600 hover:bg-white"
              }`}
              title="Search messages"
            >
              <Search size={20} />
            </button>

            {/* More Options */}
            <button
              className="p-2.5 text-gray-600 hover:text-gray-800 hover:bg-white rounded-xl transition-all duration-200"
              title="More options"
            >
              <MoreVertical size={20} />
            </button>

            {/* Close Chat */}
            <button
              onClick={onClose}
              className="p-2.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200"
              title="Close chat"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
      {/* Messages Area - Fixed alignment */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-white to-gray-50/50">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <p>No messages yet</p>
            <p className="text-sm mt-1">
              Start the conversation by sending a message!
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg) => {
              const fileData = getFileData(msg);
              const hasFileData = hasFile(msg);

              return (
                <div
                  key={msg._id || msg.id}
                  ref={(el) => (messageRefs.current[msg._id || msg.id] = el)}
                  className={`flex ${
                    msg.isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  <div className="max-w-[80%] sm:max-w-[70%] md:max-w-[60%]">
                    {/* Show sender name only for received messages (left side) */}
                    {!msg.isUser && msg.sender && (
                      <p className="text-xs text-gray-500 mb-1 ml-2">
                        {msg.sender}
                      </p>
                    )}

                    {/* Message Container */}
                    <div
                      className={`rounded-2xl px-4 py-3 transition-all duration-300 ${
                        msg.isUser
                          ? "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-none shadow-lg"
                          : "bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-200"
                      } ${
                        highlightedMessageId === (msg._id || msg.id)
                          ? "ring-2 ring-yellow-400 ring-opacity-70 transform scale-105"
                          : ""
                      }`}
                    >
                      {/* File message UI */}
                      {hasFileData && fileData && (
                        <div
                          className={`mb-2 rounded-lg overflow-hidden border ${
                            msg.isUser ? "border-blue-300" : "border-gray-200"
                          }`}
                        >
                          {/* Image preview */}
                          {fileData.fileType?.startsWith("image/") ||
                          fileData.url?.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                            <div className="relative">
                              <img
                                src={fileData.url}
                                alt="Shared file"
                                className="w-full max-w-xs max-h-64 object-cover"
                                onError={(e) => {
                                  // If image fails to load, show file card instead
                                  e.target.style.display = "none";
                                  e.target.nextSibling.style.display = "flex";
                                }}
                              />
                              <div className="hidden p-3 flex items-center gap-3 bg-gray-100">
                                <div className="p-2 rounded-lg bg-gray-300 text-gray-700">
                                  {getFileIcon(
                                    fileData.fileType,
                                    fileData.fileName
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate text-gray-800">
                                    {fileData.fileName || "Image"}
                                  </p>
                                  {/* <p className="text-xs text-gray-500">
                                    {formatFileSize(fileData.fileSize)}
                                  </p> */}
                                </div>
                                <button
                                  onClick={() =>
                                    handleFileDownload(
                                      fileData.url,
                                      fileData.fileName
                                    )
                                  }
                                  className="p-2 rounded-full hover:bg-gray-200 transition-all text-gray-500"
                                >
                                  <Download size={16} />
                                </button>
                              </div>
                              <button
                                onClick={() =>
                                  handleFileDownload(
                                    fileData.url,
                                    fileData.fileName
                                  )
                                }
                                className="absolute bottom-2 right-2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-all"
                              >
                                <Download size={16} />
                              </button>
                            </div>
                          ) : (
                            /* File card for non-image files */
                            <div
                              className={`p-3 flex items-center gap-3 ${
                                msg.isUser ? "bg-blue-400/20" : "bg-gray-100"
                              }`}
                            >
                              <div
                                className={`p-2 rounded-lg ${
                                  msg.isUser
                                    ? "bg-blue-500 text-white"
                                    : "bg-gray-300 text-gray-700"
                                }`}
                              >
                                {getFileIcon(
                                  fileData.fileType,
                                  fileData.fileName
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p
                                  className={`text-sm font-medium truncate ${
                                    msg.isUser ? "text-white" : "text-gray-800"
                                  }`}
                                >
                                  {fileData.fileName || "File"}
                                </p>
                                <p
                                  className={`text-xs ${
                                    msg.isUser
                                      ? "text-blue-100"
                                      : "text-gray-500"
                                  }`}
                                >
                                  {/* {formatFileSize(fileData.fileSize)} */}
                                </p>
                              </div>
                              <button
                                onClick={() =>
                                  handleFileDownload(
                                    fileData.url,
                                    fileData.fileName
                                  )
                                }
                                className={`p-2 rounded-full hover:bg-opacity-20 transition-all ${
                                  msg.isUser
                                    ? "text-blue-100 hover:bg-white"
                                    : "text-gray-500 hover:bg-gray-200"
                                }`}
                              >
                                <Download size={16} />
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Text message */}
                      {msg.text && (
                        <div
                          className="text-sm leading-relaxed whitespace-pre-wrap break-words overflow-wrap-anywhere"
                          style={{
                            wordBreak: "break-word",
                            overflowWrap: "anywhere",
                            maxWidth: "100%",
                          }}
                        >
                          {searchQuery
                            ? highlightText(msg.text, searchQuery)
                            : msg.text}
                        </div>
                      )}

                      {/* Time with proper alignment */}
                      <div
                        className={`text-xs mt-2 flex ${
                          msg.isUser ? "justify-end" : "justify-start"
                        } ${msg.isUser ? "text-blue-100" : "text-gray-500"}`}
                      >
                        {formatTime(msg.createdAt || msg.timestamp)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none px-4 py-3">
                  <div className="flex items-center gap-1">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>
      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white/80 backdrop-blur-sm p-4">
        {/* File Preview */}
        {file && (
          <div className="mb-3 p-3 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {filePreview ? (
                  <img
                    src={filePreview}
                    alt="Preview"
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    {getFileIcon(file.type, file.name)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-800 truncate max-w-xs">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {/* {formatFileSize(file.size)} */}
                  </p>
                </div>
              </div>
              <button
                onClick={removeFile}
                className="p-1 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <label className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all cursor-pointer">
            <Paperclip size={20} />
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows="1"
              className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white shadow-sm whitespace-pre-wrap break-words"
              style={{ minHeight: "44px", maxHeight: "120px" }}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!message.trim() && !file}
            className={`p-3 rounded-xl transition-all shadow-lg ${
              message.trim() || file
                ? "bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transform hover:scale-105"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatUi;
