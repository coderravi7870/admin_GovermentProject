import {
  X,
  Check,
  Building,
  MapPin,
  UserCheck,
  Mail,
  User,
  Lock,
  Layers,
  Users,
} from "lucide-react";
import { useContext, useState } from "react";
import { adminContext } from "../store/CreateMasterContext";

// Import all components
import DepartmentForm from "./CreateDepartment";
import DepartmentHeadForm from "./DepartmentHead";
import DistrictForm from "./CreateDistrict";
import DistrictHeadForm from "./DistrictHead";
import BlockForm from "./CreateBlock";
import BlockHeadForm from "./BlockHead";
import CooperatorForm from "./CoOperator";

const CreateMasterPopup = ({ isOpen, onClose }) => {
  const [selectedOption, setSelectedOption] = useState("admin");
  const { createDepartment, loading } = useContext(adminContext);

  // Mock data for dropdowns
  const departments = ["Education", "Health", "Agriculture"];
  const districts = ["Raipur", "Bilaspur", "Durg"];
  const blocks = ["Block A", "Block B", "Block C"];

  // Form data for Admin option
  const [adminFormData, setAdminFormData] = useState({
    departmentName: "",
    departmentHeadName: "",
    departmentHeadEmail: "",
    departmentHeadPassword: "",
    state: "Chhattisgarh",
  });

  // Handler for Admin form
  const handleAdminInputChange = (e) => {
    setAdminFormData({
      ...adminFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleReset = () => {
    setAdminFormData({
      departmentName: "",
      departmentHeadName: "",
      departmentHeadEmail: "",
      departmentHeadPassword: "",
      state: "Chhattisgarh",
    });
  };

  // Submit handler for Admin form
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDepartment(
        adminFormData.departmentName,
        adminFormData.departmentHeadName,
        adminFormData.departmentHeadEmail,
        adminFormData.departmentHeadPassword,
        adminFormData.state
      );
      onClose();
      handleReset();
    } catch (error) {
      console.error("Error creating admin:", error);
    }
  };

  // Handlers for other components
  const handleDepartmentSubmit = (data) => {
    console.log("Department created:", data);
    // Add your API call here
  };

  const handleDepartmentHeadSubmit = (data) => {
    console.log("Department Head created:", data);
    // Add your API call here
  };

  const handleDistrictSubmit = (data) => {
    console.log("District created:", data);
    // Add your API call here
  };

  const handleDistrictHeadSubmit = (data) => {
    console.log("District Head created:", data);
    // Add your API call here
  };

  const handleBlockSubmit = (data) => {
    console.log("Block created:", data);
    // Add your API call here
  };

  const handleBlockHeadSubmit = (data) => {
    console.log("Block Head created:", data);
    // Add your API call here
  };

  const handleCooperatorSubmit = (data) => {
    console.log("Cooperator created:", data);
    // Add your API call here
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Popup Container - Fixed height with scrolling */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden z-50 flex flex-col">
        {/* Header - Fixed */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Create Master</h2>
              <p className="text-blue-100 text-sm">
                Add new administrative units
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content Area - Scrollable */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Left Side - Options */}
          <div className="w-1/3 bg-gray-50 border-r border-gray-200 p-6 overflow-y-auto">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Check className="w-4 h-4" />
              Select Creation Type
            </h3>

            <div className="space-y-3">
              {/* Create Admin Option */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "admin"
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="admin"
                    checked={selectedOption === "admin"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "admin"
                        ? "border-blue-500 bg-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "admin" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">
                    Create Admin
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    Department & Department Head only
                  </p>
                </div>
                <UserCheck className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create Department */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "department"
                    ? "border-green-500 bg-green-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="department"
                    checked={selectedOption === "department"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "department"
                        ? "border-green-500 bg-green-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "department" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">
                    Create Department
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    Add new department only
                  </p>
                </div>
                <Building className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create Department Head */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "departmentHead"
                    ? "border-green-600 bg-green-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="departmentHead"
                    checked={selectedOption === "departmentHead"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "departmentHead"
                        ? "border-green-600 bg-green-600"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "departmentHead" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">
                    Department Head
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    Add department head
                  </p>
                </div>
                <User className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create District */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "district"
                    ? "border-purple-500 bg-purple-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="district"
                    checked={selectedOption === "district"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "district"
                        ? "border-purple-500 bg-purple-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "district" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">
                    Create District
                  </span>
                  <p className="text-sm text-gray-600 mt-1">Add new district</p>
                </div>
                <MapPin className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create District Head */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "districtHead"
                    ? "border-purple-600 bg-purple-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="districtHead"
                    checked={selectedOption === "districtHead"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "districtHead"
                        ? "border-purple-600 bg-purple-600"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "districtHead" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">
                    District Head
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    Add district head
                  </p>
                </div>
                <User className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create Block */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "block"
                    ? "border-orange-500 bg-orange-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="block"
                    checked={selectedOption === "block"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "block"
                        ? "border-orange-500 bg-orange-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "block" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">
                    Create Block
                  </span>
                  <p className="text-sm text-gray-600 mt-1">Add new block</p>
                </div>
                <Layers className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create Block Head */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "blockHead"
                    ? "border-orange-600 bg-orange-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="blockHead"
                    checked={selectedOption === "blockHead"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "blockHead"
                        ? "border-orange-600 bg-orange-600"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "blockHead" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">Block Head</span>
                  <p className="text-sm text-gray-600 mt-1">Add block head</p>
                </div>
                <User className="w-5 h-5 text-gray-400" />
              </label>

              {/* Create Co-operator */}
              <label
                className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedOption === "cooperator"
                    ? "border-red-500 bg-red-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name="creationType"
                    value="cooperator"
                    checked={selectedOption === "cooperator"}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOption === "cooperator"
                        ? "border-red-500 bg-red-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedOption === "cooperator" && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-medium text-gray-800">Co-operator</span>
                  <p className="text-sm text-gray-600 mt-1">Add co-operator</p>
                </div>
                <Users className="w-5 h-5 text-gray-400" />
              </label>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="w-2/3 p-6 overflow-y-auto">
            <h3 className="font-semibold text-gray-800 mb-6">
              {selectedOption === "admin" && "Admin Creation Form"}
              {selectedOption === "department" && "Department Creation Form"}
              {selectedOption === "departmentHead" &&
                "Department Head Creation Form"}
              {selectedOption === "district" && "District Creation Form"}
              {selectedOption === "districtHead" &&
                "District Head Creation Form"}
              {selectedOption === "block" && "Block Creation Form"}
              {selectedOption === "blockHead" && "Block Head Creation Form"}
              {selectedOption === "cooperator" && "Co-operator Creation Form"}
            </h3>

            {/* Render different forms based on selection */}
            {selectedOption === "admin" && (
              <>
                {/* State Field (Fixed) */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State
                  </label>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value="Chhattisgarh"
                      disabled
                      className="w-full bg-transparent text-gray-600 font-medium cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    This field cannot be changed
                  </p>
                </div>

                {/* Admin Form */}
                <form onSubmit={handleAdminSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    {/* Department Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department Name *
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="departmentName"
                          value={adminFormData.departmentName}
                          onChange={handleAdminInputChange}
                          placeholder="Enter department name"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    {/* Department Head Fields */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department Head Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          name="departmentHeadName"
                          value={adminFormData.departmentHeadName}
                          onChange={handleAdminInputChange}
                          placeholder="Enter department head name"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department Head Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          name="departmentHeadEmail"
                          value={adminFormData.departmentHeadEmail}
                          onChange={handleAdminInputChange}
                          placeholder="Enter department head email"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department Head Password *
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="password"
                          name="departmentHeadPassword"
                          value={adminFormData.departmentHeadPassword}
                          onChange={handleAdminInputChange}
                          placeholder="Enter department head password"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-6 border-t border-gray-200 mt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Creating..." : "Create Admin"}
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      disabled={loading}
                      className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </>
            )}

            {/* Render imported components for other options */}
            {selectedOption === "department" && (
              <DepartmentForm
                onSubmit={handleDepartmentSubmit}
                loading={loading}
              />
            )}

            {selectedOption === "departmentHead" && (
              <DepartmentHeadForm
                onSubmit={handleDepartmentHeadSubmit}
                loading={loading}
              />
            )}

            {selectedOption === "district" && (
              <DistrictForm
                onSubmit={handleDistrictSubmit}
                departments={departments}
              />
            )}

            {selectedOption === "districtHead" && (
              <DistrictHeadForm
                onSubmit={handleDistrictHeadSubmit}
                onClose={onClose}
                districts={districts}
              />
            )}

            {selectedOption === "block" && (
              <BlockForm
                onSubmit={handleBlockSubmit}
                onClose={onClose}
                departments={departments}
                districts={districts}
              />
            )}

            {selectedOption === "blockHead" && (
              <BlockHeadForm
                onSubmit={handleBlockHeadSubmit}
                onClose={onClose}
                blocks={blocks}
              />
            )}

            {selectedOption === "cooperator" && (
              <CooperatorForm
                onSubmit={handleCooperatorSubmit}
                onClose={onClose}
                departments={departments}
                districts={districts}
                blocks={blocks}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateMasterPopup;
