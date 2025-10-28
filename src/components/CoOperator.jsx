import {
  Building,
  MapPin,
  Layers,
  Users,
  Mail,
  Lock,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState, useContext } from "react";
import { adminContext } from "../store/CreateMasterContext";

const CooperatorForm = () => {
  const {
    fetchDepartmentsSingle,
    getDistricts,
    departmentsSingle,
    districts,
    blocks,
    loading,
    createCoOperator,
  } = useContext(adminContext);

  const [formData, setFormData] = useState({
    departmentName: "",
    districtName: "",
    blockName: "",
    coOperatorName: "",
    coOperatorEmail: "",
    coOperatorPassword: "",
  });

  const [showDeptDropdown, setShowDeptDropdown] = useState(false);
  const [showDistrictDropdown, setShowDistrictDropdown] = useState(false);
  const [showBlockDropdown, setShowBlockDropdown] = useState(false);

  useEffect(() => {
    fetchDepartmentsSingle();
    getDistricts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCoOperator(formData);
    setFormData({
      departmentName: "",
      districtName: "",
      blockName: "",
      coOperatorName: "",
      coOperatorEmail: "",
      coOperatorPassword: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Department */}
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

      {/* District */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          District
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border rounded-xl cursor-pointer bg-white"
            onClick={() => setShowDistrictDropdown(!showDistrictDropdown)}
          >
            {formData.districtName || "Select district"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {showDistrictDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {districts.map((district, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 hover:bg-orange-50 cursor-pointer border-b border-gray-100"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      districtName: district.districtName || district,
                    });
                    setShowDistrictDropdown(false);
                  }}
                >
                  {district.districtName || district}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Block */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Block
        </label>
        <div className="relative">
          <Layers className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border rounded-xl cursor-pointer bg-white"
            onClick={() => setShowBlockDropdown(!showBlockDropdown)}
          >
            {formData.blockName || "Select block"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {showBlockDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {blocks.map((block, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3 hover:bg-orange-50 cursor-pointer border-b border-gray-100"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      blockName: block.blockName || block,
                    });
                    setShowBlockDropdown(false);
                  }}
                >
                  {block.blockName || block}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Co-operator Name
        </label>
        <div className="relative">
          <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.coOperatorName}
            onChange={(e) =>
              setFormData({ ...formData, coOperatorName: e.target.value })
            }
            placeholder="Enter co-operator name"
            className="w-full pl-10 pr-4 py-3 border rounded-xl"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.coOperatorEmail}
            onChange={(e) =>
              setFormData({ ...formData, coOperatorEmail: e.target.value })
            }
            placeholder="Enter co-operator email"
            className="w-full pl-10 pr-4 py-3 border rounded-xl"
            required
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={formData.coOperatorPassword}
            onChange={(e) =>
              setFormData({ ...formData, coOperatorPassword: e.target.value })
            }
            placeholder="Enter password"
            className="w-full pl-10 pr-4 py-3 border rounded-xl"
            required
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-orange-600 text-white py-3 rounded-xl"
        >
          {loading ? "Creating..." : "Create Co-operator"}
        </button>
        <button
          type="button"
          onClick={() =>
            setFormData({
              departmentName: "",
              districtName: "",
              blockName: "",
              cooperatorName: "",
              cooperatorEmail: "",
              cooperatorPassword: "",
            })
          }
          className="flex-1 border border-gray-300 py-3 rounded-xl"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CooperatorForm;
