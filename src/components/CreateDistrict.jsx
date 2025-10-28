import { Building, MapPin, ChevronDown } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { adminContext } from "../store/CreateMasterContext";
import { toast } from "react-toastify";

const DistrictForm = () => {
  const { fetchDepartmentsSingle, departmentsSingle, createDistrict, loading } =
    useContext(adminContext);

  const [formData, setFormData] = useState({
    departmentName: "",
    districtName: "",
  });

  const [showDeptDropdown, setShowDeptDropdown] = useState(false);

  // ✅ Fetch departments when component mounts
  useEffect(() => {
    fetchDepartmentsSingle();
  }, []);

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.departmentName || !formData.districtName) {
      return toast.error("Please fill all fields");
    }

    await createDistrict(formData);
    setFormData({ departmentName: "", districtName: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-6 bg-white rounded-2xl shadow-md"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Create District
      </h2>

      {/* Department Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Department *
        </label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent cursor-pointer bg-white"
            onClick={() => setShowDeptDropdown(!showDeptDropdown)}
          >
            {formData.departmentName || "Select department"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          {/* Department Dropdown List */}
          {showDeptDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {departmentsSingle.length === 0 ? (
                <div className="px-4 py-3 text-gray-500">
                  No departments found
                </div>
              ) : (
                departmentsSingle.map((dept, index) => (
                  <div
                    key={index}
                    className="px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-100"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        departmentName: dept.departmentName,
                      });
                      setShowDeptDropdown(false);
                    }}
                  >
                    {dept.departmentName}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* District Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          District Name *
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.districtName}
            onChange={(e) =>
              setFormData({ ...formData, districtName: e.target.value })
            }
            placeholder="Enter district name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-6 rounded-xl font-medium hover:from-green-700 hover:to-green-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create District"}
        </button>
        <button
          type="button"
          onClick={() => setFormData({ departmentName: "", districtName: "" })}
          className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default DistrictForm;
