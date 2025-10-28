import { Building, MapPin, Layers, ChevronDown } from "lucide-react";
import { useState, useContext, useEffect } from "react";
import { adminContext } from "../store/CreateMasterContext";

const BlockForm = () => {
  const {
    fetchDepartmentsSingle,
    departmentsSingle,
    getDistricts,
    districts,
    createBlock,
    loading,
  } = useContext(adminContext);

  const [formData, setFormData] = useState({
    departmentName: "",
    districtName: "",
    blockName: "",
  });

  const [showDeptDropdown, setShowDeptDropdown] = useState(false);
  const [showDistrictDropdown, setShowDistrictDropdown] = useState(false);

  useEffect(() => {
    fetchDepartmentsSingle();
    getDistricts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting block:", formData);
    const success = await createBlock(formData);
    if (success)
      setFormData({ departmentName: "", districtName: "", blockName: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Department Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Department *
        </label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl cursor-pointer bg-white"
            onClick={() => setShowDeptDropdown(!showDeptDropdown)}
          >
            {formData.departmentName || "Select department"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {showDeptDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {departmentsSingle.length === 0 ? (
                <div className="px-4 py-3 text-gray-500">
                  No departments found
                </div>
              ) : (
                departmentsSingle.map((dept) => (
                  <div
                    key={dept._id}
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

      {/* District Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select District *
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl cursor-pointer bg-white"
            onClick={() => setShowDistrictDropdown(!showDistrictDropdown)}
          >
            {formData.districtName || "Select district"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {showDistrictDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {districts.length === 0 ? (
                <div className="px-4 py-3 text-gray-400 text-sm">
                  No districts found
                </div>
              ) : (
                districts.map((district) => (
                  <div
                    key={district._id}
                    className="px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-100"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        districtName: district.districtName,
                      });
                      setShowDistrictDropdown(false);
                    }}
                  >
                    {district.districtName}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Block Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Block Name *
        </label>
        <div className="relative">
          <Layers className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.blockName}
            onChange={(e) =>
              setFormData({ ...formData, blockName: e.target.value })
            }
            placeholder="Enter block name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create Block"}
        </button>
        <button
          type="button"
          onClick={() =>
            setFormData({ departmentName: "", districtName: "", blockName: "" })
          }
          className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default BlockForm;
