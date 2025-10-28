import { MapPin, User, Mail, Lock, ChevronDown } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { adminContext } from "../store/CreateMasterContext"; // tumhara context

const DistrictHeadForm = ({ onSuccess }) => {
  const { assignDistrictHead, getDistricts, districts, loading } =
    useContext(adminContext);

  const [formData, setFormData] = useState({
    districtName: "",
    districtHeadName: "",
    districtHeadEmail: "",
    districtHeadPassword: "",
  });

  const [showDistrictDropdown, setShowDistrictDropdown] = useState(false);

  // ✅ Fetch districts on mount
  useEffect(() => {
    getDistricts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await assignDistrictHead(formData);
    if (success) {
      setFormData({
        districtName: "",
        districtHeadName: "",
        districtHeadEmail: "",
        districtHeadPassword: "",
      });
      if (onSuccess) onSuccess(); // optional callback to close popup
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* District Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select District *
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />

          {/* Selected district */}
          <div
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent cursor-pointer bg-white"
            onClick={() => setShowDistrictDropdown(!showDistrictDropdown)}
          >
            {formData.districtName || "Select district"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          {/* Dropdown menu */}
          {showDistrictDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {Array.isArray(districts) && districts.length > 0 ? (
                districts.map((district) => (
                  <div
                    key={district._id}
                    className="px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-100"
                    onClick={() => {
                      setFormData({
                        ...formData,
                        districtName: district.districtName, // ✅ only name stored
                      });
                      setShowDistrictDropdown(false);
                    }}
                  >
                    {district.districtName}
                  </div>
                ))
              ) : (
                <div className="px-4 py-3 text-gray-400 text-sm">
                  No districts found
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* District Head Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          District Head Name *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.districtHeadName}
            onChange={(e) =>
              setFormData({ ...formData, districtHeadName: e.target.value })
            }
            placeholder="Enter district head name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* District Head Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          District Head Email *
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.districtHeadEmail}
            onChange={(e) =>
              setFormData({ ...formData, districtHeadEmail: e.target.value })
            }
            placeholder="Enter district head email"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      {/* District Head Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          District Head Password *
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={formData.districtHeadPassword}
            onChange={(e) =>
              setFormData({ ...formData, districtHeadPassword: e.target.value })
            }
            placeholder="Enter district head password"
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
          {loading ? "Creating..." : "Create Head"}
        </button>
        <button
          type="button"
          onClick={() =>
            setFormData({
              districtName: "",
              districtHeadName: "",
              districtHeadEmail: "",
              districtHeadPassword: "",
            })
          }
          className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default DistrictHeadForm;
