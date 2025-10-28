import {
  ChevronDown,
  Building,
  LogOut,
  User,
  Settings,
  Activity,
  Shield,
} from "lucide-react";
import { useContext, useState } from "react";
import CreateMasterPopup from "./CreateMaster";
import { useNavigate } from "react-router";
import { adminContext } from "../store/CreateMasterContext";

const Topbar = ({ userRole }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCreateMasterOpen, setIsCreateMasterOpen] = useState(false);

  const { setRole, setIsAuthenticated, Adminlogout, logout } =
    useContext(adminContext);
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    if (userRole === "Super Admin") {
      logout(); // context wala function (ye localStorage bhi clear karega)
      navigate("/super-admin-login");
    } else {
      Adminlogout();
      navigate("/admin-login");
    }
  };

  // Short name initials
  const initials = userRole === "Super Admin" ? "SA" : "AD";

  return (
    <>
      <div className="w-full fixed top-0 left-0 z-50 bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg px-6 py-3 flex justify-between items-center">
        {/* Left Side - Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-bold text-lg">{initials}</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{userRole}</h1>
              <p className="text-blue-100 text-sm">Administrator Panel</p>
            </div>
          </div>
        </div>

        {/* Right Side - Actions */}
        <div className="flex items-center gap-4">
          {/* Create Master Button -> ab Super Admin + Admin dono ke liye */}
          {(userRole === "Super Admin" || userRole === "Admin") && (
            <div className="relative">
              <button
                onClick={() => setIsCreateMasterOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 text-white font-medium hover:shadow-lg backdrop-blur-sm cursor-pointer hover:scale-105 active:scale-95"
              >
                <Building className="w-4 h-4" />
                Create Master
              </button>
            </div>
          )}

          {/* Profile Section */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 p-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200 group backdrop-blur-sm cursor-pointer hover:scale-105 active:scale-95"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white to-blue-100 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
                <span className="text-blue-600 font-bold text-sm">
                  {initials}
                </span>
              </div>
              <div className="text-left mr-2">
                <p className="text-white text-sm font-semibold">{userRole}</p>
                <p className="text-blue-200 text-xs">Administrator</p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-white transition-transform duration-200 ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 top-16 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100/80 backdrop-blur-lg overflow-hidden z-50 animate-in fade-in-50 slide-in-from-top-2 duration-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md hover:scale-105 transition-transform duration-200 cursor-pointer">
                      <span className="text-white font-bold text-base">
                        {initials}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate">
                        {userRole}
                      </p>
                      <p className="text-sm text-gray-600 truncate">
                        {userRole.toLowerCase()}@example.com
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Shield className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-green-600 font-medium">
                          Administrator
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  <button className="w-full flex items-center gap-3 px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 transition-all duration-200 group cursor-pointer hover:translate-x-1 hover:shadow-md rounded-lg mx-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-all duration-200 group-hover:scale-110">
                      <User className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                        My Profile
                      </p>
                      <p className="text-xs text-gray-500 group-hover:text-blue-500 transition-colors">
                        View personal information
                      </p>
                    </div>
                  </button>

                  <button className="w-full flex items-center gap-3 px-5 py-3 text-sm text-gray-700 hover:bg-purple-50 transition-all duration-200 group cursor-pointer hover:translate-x-1 hover:shadow-md rounded-lg mx-2">
                    <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center group-hover:bg-purple-200 transition-all duration-200 group-hover:scale-110">
                      <Settings className="w-4 h-4 text-purple-600 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-800 group-hover:text-purple-600 transition-colors">
                        Settings
                      </p>
                      <p className="text-xs text-gray-500 group-hover:text-purple-500 transition-colors">
                        Manage preferences
                      </p>
                    </div>
                  </button>

                  <button className="w-full flex items-center gap-3 px-5 py-3 text-sm text-gray-700 hover:bg-green-50 transition-all duration-200 group cursor-pointer hover:translate-x-1 hover:shadow-md rounded-lg mx-2">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-200 transition-all duration-200 group-hover:scale-110">
                      <Activity className="w-4 h-4 text-green-600 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-800 group-hover:text-green-600 transition-colors">
                        Activity Log
                      </p>
                      <p className="text-xs text-gray-500 group-hover:text-green-500 transition-colors">
                        Recent activities
                      </p>
                    </div>
                  </button>
                </div>

                {/* Logout Section */}
                <div className="border-t border-gray-100 bg-gray-50/50 px-3 py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 group cursor-pointer hover:translate-x-1 hover:shadow-md"
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-all duration-200 group-hover:scale-110">
                      <LogOut className="w-4 h-4 text-red-600 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium group-hover:text-red-700 transition-colors">
                        Logout
                      </p>
                      <p className="text-xs text-red-500 group-hover:text-red-600 transition-colors">
                        Sign out from system
                      </p>
                    </div>
                  </button>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span
                      className="hover:text-gray-700 transition-colors cursor-help"
                      title="Last login time"
                    >
                      Last login: Today
                    </span>
                    <span className="flex items-center gap-1 hover:text-green-600 transition-colors cursor-default">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      Online
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Backdrop */}
        {isProfileOpen && (
          <div
            className="fixed inset-0 z-40 cursor-pointer"
            onClick={() => setIsProfileOpen(false)}
          />
        )}
      </div>

      {/* Create Master Popup -> Super Admin + Admin dono ke liye */}
      {(userRole === "Super Admin" || userRole === "Admin") && (
        <CreateMasterPopup
          isOpen={isCreateMasterOpen}
          onClose={() => setIsCreateMasterOpen(false)}
        />
      )}
    </>
  );
};

export default Topbar;
