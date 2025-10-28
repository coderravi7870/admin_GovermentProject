import { Building, User, Mail, Lock, ChevronDown } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { adminContext } from "../store/CreateMasterContext";

const DepartmentHeadForm = ({ onSuccess }) => {
  const {
    assignDepartmentHead,
    fetchDepartmentsSingle,
    departmentsSingle,
    loading,
  } = useContext(adminContext);

  const [formData, setFormData] = useState({
    departmentName: "",
    departmentHeadName: "",
    departmentHeadEmail: "",
    departmentHeadPassword: "",
  });

  const [showDropdown, setShowDropdown] = useState(false);

  // ✅ Fetch departments on mount
  useEffect(() => {
    fetchDepartmentsSingle();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await assignDepartmentHead(formData);
    if (success) {
      setFormData({
        departmentName: "",
        departmentHeadName: "",
        departmentHeadEmail: "",
        departmentHeadPassword: "",
      });
      if (onSuccess) onSuccess(); // optional callback e.g. to close popup
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-2xl shadow-md"
    >
      {/* Department Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Department *
        </label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer bg-white"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {formData.departmentName || "Select department"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          {showDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {departmentsSingle.length > 0 ? (
                departmentsSingle.map((dept, index) => (
                  <div
                    key={index}
                    className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        departmentName: dept.departmentName,
                      });
                      setShowDropdown(false);
                    }}
                  >
                    {dept.departmentName}
                  </div>
                ))
              ) : (
                <div className="px-4 py-3 text-gray-400 text-sm">
                  No departments found
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Department Head Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Department Head Name *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.departmentHeadName}
            onChange={(e) =>
              setFormData({ ...formData, departmentHeadName: e.target.value })
            }
            placeholder="Enter department head name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Department Head Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Department Head Email *
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.departmentHeadEmail}
            onChange={(e) =>
              setFormData({ ...formData, departmentHeadEmail: e.target.value })
            }
            placeholder="Enter department head email"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Department Head Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Department Head Password *
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={formData.departmentHeadPassword}
            onChange={(e) =>
              setFormData({
                ...formData,
                departmentHeadPassword: e.target.value,
              })
            }
            placeholder="Enter department head password"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4 border-t border-gray-200 mt-6">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create Department Head"}
        </button>
        <button
          type="button"
          onClick={() =>
            setFormData({
              departmentName: "",
              departmentHeadName: "",
              departmentHeadEmail: "",
              departmentHeadPassword: "",
            })
          }
          className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-300 transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default DepartmentHeadForm;
