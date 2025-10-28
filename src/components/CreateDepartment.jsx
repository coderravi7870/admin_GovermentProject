// components/forms/DepartmentForm.jsx
import { Building } from "lucide-react";
import { useState, useContext } from "react";
import { adminContext } from "../store/CreateMasterContext";

const DepartmentForm = ({ onCancel }) => {
  const [formData, setFormData] = useState({ departmentName: "" });
  const { addDepartment, loading } = useContext(adminContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.departmentName.trim()) return;

    const success = await addDepartment(formData.departmentName);

    if (success) {
      // ✅ Reset form fields after success
      setFormData({ departmentName: "" });

      // Optional: close popup/modal if available
      if (onCancel) onCancel();
    }
  };

  const handleCancel = () => {
    setFormData({ departmentName: "" });
    if (onCancel) onCancel();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-2xl shadow-md"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Department Name *
        </label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.departmentName}
            onChange={(e) => setFormData({ departmentName: e.target.value })}
            placeholder="Enter department name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t border-gray-200 mt-6">
        <button
          type="button"
          onClick={handleCancel}
          className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-300 transition-all"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create Department"}
        </button>
      </div>
    </form>
  );
};

export default DepartmentForm;
