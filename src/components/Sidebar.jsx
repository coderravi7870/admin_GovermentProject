import { useState, useEffect, useContext } from "react";
import CreateThreadModal from "./CreateThreadModal";
import { Search, MessageSquare, Users, Clock, Bell } from "lucide-react";
import { adminContext } from "../store/CreateMasterContext";

const districtsData = ["Durg", "Raipur", "Bilaspur"];
const blocksData = ["Bhiali", "Krurd", "Mohanpur"];

const Sidebar = ({ onThreadSelect, activeThread }) => {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    fetchAdminThreads,
    threadsAdmin,
    createThread,
    loading,
    unreadCounts,
    totalUnread,
    markMessagesAsSeen,
  } = useContext(adminContext);

  useEffect(() => {
    fetchAdminThreads();
  }, []);

  const filteredThreads = threadsAdmin.filter((thread) =>
    thread.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateThread = async (data) => {
    const newThread = await createThread(data);
    if (newThread) onThreadSelect(newThread);
  };

  const handleThreadSelect = async (thread) => {
    onThreadSelect(thread);
    if (unreadCounts[thread._id] > 0) {
      await markMessagesAsSeen(thread._id);
    }
  };

  const sortedThreads = [...filteredThreads].sort((a, b) => {
    const aUnread = unreadCounts[a._id] || 0;
    const bUnread = unreadCounts[b._id] || 0;

    if (aUnread > 0 && bUnread === 0) return -1;
    if (bUnread > 0 && aUnread === 0) return 1;

    return (
      new Date(b.updatedAt || b.createdAt) -
      new Date(a.updatedAt || a.createdAt)
    );
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return date.toLocaleDateString();
  };

  const getLastMessagePreview = (thread) => {
    return thread.lastMessage || "No messages yet";
  };

  return (
    <>
      <div className="w-100 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col shadow-xl border-r border-gray-700">
        {/* Header */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Message Threads
            </h2>
            <div className="flex items-center gap-3">
              {totalUnread > 0 && (
                <div className="relative">
                  <Bell className="w-5 h-5 text-yellow-400" />
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">
                    {totalUnread > 99 ? "99+" : totalUnread}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 text-gray-400">
                <Users size={16} />
                <span className="text-sm">{threadsAdmin.length} Threads</span>
              </div>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search threads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Thread List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {loading ? (
            <p className="text-center text-gray-400">Loading threads...</p>
          ) : sortedThreads.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No threads found</p>
            </div>
          ) : (
            sortedThreads.map((thread) => {
              const unreadCount = unreadCounts[thread._id] || 0;
              const hasUnread = unreadCount > 0;

              return (
                <div
                  key={thread._id}
                  onClick={() => handleThreadSelect(thread)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-200 group border ${
                    activeThread?._id === thread._id
                      ? "bg-blue-500/20 border-blue-400/50 shadow-lg transform scale-[1.02]"
                      : hasUnread
                      ? "bg-green-900/20 border-green-400/30 hover:bg-green-800/20 shadow-md"
                      : "bg-gray-800/50 border-gray-600 hover:bg-gray-700/50 hover:border-gray-500"
                  } ${hasUnread ? "animate-pulse-subtle" : ""}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3
                      className={`font-semibold group-hover:text-blue-200 transition-colors line-clamp-1 flex-1 mr-2 ${
                        hasUnread ? "text-white font-bold" : "text-white"
                      }`}
                    >
                      {thread.title}
                    </h3>

                    {hasUnread && (
                      <div className="flex-shrink-0">
                        <span className="bg-green-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                          {unreadCount > 99 ? "99+" : unreadCount}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mb-2">
                    <p
                      className={`text-sm line-clamp-1 ${
                        hasUnread ? "text-white font-medium" : "text-gray-400"
                      }`}
                    >
                      {getLastMessagePreview(thread)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-gray-400">
                      <Users size={12} />
                      <span>{thread.memberCount} members</span>
                    </div>
                    <div
                      className={`flex items-center gap-1 ${
                        hasUnread ? "text-green-400" : "text-gray-400"
                      }`}
                    >
                      <Clock size={12} />
                      <span className="text-xs">
                        {formatDate(thread.updatedAt || thread.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Create Thread Button */}
        <div className="p-4 border-t border-gray-700 bg-gray-900/50">
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-3.5 rounded-xl font-semibold transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <MessageSquare size={18} />
            Create New Thread
          </button>
        </div>
      </div>

      {isModalOpen && (
        <CreateThreadModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreate={handleCreateThread}
          districts={districtsData}
          blocks={blocksData}
        />
      )}

      <style jsx>{`
        @keyframes pulse-subtle {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
