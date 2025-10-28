// components/Home.jsx
import { useState } from "react";
import Topbar from "../../components/Topbar";
import Sidebar from "../../components/Sidebar";
import ChatUi from "../../components/ChatUi";

const Home = () => {
  const [activeThread, setActiveThread] = useState(null);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Topbar */}
      <Topbar userRole="Super Admin" />

      {/* Main Content */}
      <div
        className="flex flex-1"
        style={{ marginTop: "76px", height: "calc(100vh - 76px)" }}
      >
        {/* Sidebar */}
        <Sidebar onThreadSelect={setActiveThread} activeThread={activeThread} />

        {/* Chat Area or Welcome Screen */}
        {activeThread ? (
          <ChatUi thread={activeThread} onClose={() => setActiveThread(null)} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <div className="text-center max-w-md mx-auto p-8">
              <div className="w-24 h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Welcome to Super Admin Chat
              </h3>
              <p className="text-gray-600">
                Select a thread from the sidebar to start chatting
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
