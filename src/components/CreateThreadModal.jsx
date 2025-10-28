import { useState, useEffect, useCallback, useContext, useRef } from "react";
import { X, Check, ChevronDown, ChevronUp } from "lucide-react";
import { adminContext } from "../store/CreateMasterContext";

const CreateThreadModal = ({
  isOpen,
  onClose,
  onCreate,
  districts,
  blocks,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    district: [],
    block: [],
    department: [],
    departmentHead: [],
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hasFetchedDepartments, setHasFetchedDepartments] = useState(false);

  const { fetchDepartments, department, loading, threads, createThread } =
    useContext(adminContext);

  // Custom Dropdown Component
  const CustomMultiSelect = ({
    label,
    options,
    selected,
    onSelectChange,
    error,
    disabled = false,
    placeholder = "Select options...",
  }) => {
    const isOpen = openDropdown === label;
    const allSelected =
      options.length > 0 && selected.length === options.length;
    const someSelected = selected.length > 0 && !allSelected;

    const toggleDropdown = (e) => {
      e.stopPropagation();
      if (disabled) return;
      setOpenDropdown(isOpen ? null : label);
    };

    const handleSelectAll = (e) => {
      e.stopPropagation();
      if (allSelected) {
        onSelectChange([]);
      } else {
        onSelectChange([...options]);
      }
    };

    const handleOptionToggle = (option, e) => {
      e.stopPropagation();
      const isSelected = selected.some((item) => item.value === option.value);
      let newSelected;

      if (isSelected) {
        newSelected = selected.filter((item) => item.value !== option.value);
      } else {
        newSelected = [...selected, option];
      }

      onSelectChange(newSelected);
    };

    return (
      <div className="relative">
        <label className="block mb-2 text-sm font-medium text-gray-300">
          {label}
        </label>

        <button
          type="button"
          onClick={toggleDropdown}
          disabled={disabled}
          className={`w-full px-4 py-3 rounded-lg border transition-colors duration-200 text-left ${
            error ? "border-red-500" : "border-gray-700 focus:border-blue-500"
          } ${
            disabled
              ? "bg-gray-800 text-gray-500 cursor-not-allowed"
              : "bg-gray-800 text-white hover:border-gray-600 cursor-pointer"
          }`}
        >
          <div className="flex justify-between items-center">
            <span
              className={selected.length === 0 ? "text-gray-500" : "text-white"}
            >
              {selected.length === 0
                ? placeholder
                : `${selected.length} selected`}
            </span>
            {!disabled && (
              <div className="flex items-center space-x-2">
                {someSelected && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            )}
          </div>
        </button>

        {isOpen && !disabled && (
          <div className="absolute z-50 w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-xl max-h-60 overflow-y-auto bottom-full mb-1">
            {/* Select All Option */}
            <div
              className={`flex items-center px-4 py-3 cursor-pointer border-b border-gray-700 ${
                allSelected ? "bg-blue-600/20" : "hover:bg-gray-700"
              }`}
              onClick={handleSelectAll}
            >
              <div
                className={`w-5 h-5 border-2 rounded flex items-center justify-center mr-3 ${
                  allSelected
                    ? "bg-blue-500 border-blue-500"
                    : someSelected
                    ? "bg-blue-500/20 border-blue-500/50"
                    : "border-gray-500"
                }`}
              >
                {allSelected && <Check size={14} className="text-white" />}
                {someSelected && !allSelected && (
                  <div className="w-2 h-2 bg-blue-500 rounded-sm"></div>
                )}
              </div>
              <span className="text-white font-medium">Select All</span>
            </div>

            {/* Loading State */}
            {loading && label === "Department" && (
              <div className="px-4 py-3 text-center text-gray-400">
                Loading departments...
              </div>
            )}

            {/* Options List */}
            {!loading &&
              options.map((option) => {
                const isSelected = selected.some(
                  (item) => item.value === option.value
                );

                return (
                  <div
                    key={option.value}
                    className={`flex items-center px-4 py-3 cursor-pointer hover:bg-gray-700 ${
                      isSelected ? "bg-blue-600/20" : ""
                    }`}
                    onClick={(e) => handleOptionToggle(option, e)}
                  >
                    <div
                      className={`w-5 h-5 border-2 rounded flex items-center justify-center mr-3 ${
                        isSelected
                          ? "bg-blue-500 border-blue-500"
                          : "border-gray-500"
                      }`}
                    >
                      {isSelected && <Check size={14} className="text-white" />}
                    </div>
                    <span className="text-white">{option.label}</span>
                  </div>
                );
              })}

            {/* No Options State */}
            {!loading && options.length === 0 && (
              <div className="px-4 py-3 text-center text-gray-400">
                No options available
              </div>
            )}
          </div>
        )}

        {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
      </div>
    );
  };

  // Convert arrays to options
  const districtOptions = districts?.map((district) => ({
    value: district,
    label: district,
  }));

  const blockOptions = blocks?.map((block) => ({
    value: block,
    label: block,
  }));

  // Use departments from context instead of props
  const departmentOptions =
    department?.map((dept) => ({
      value: dept.departmentName || dept.name || dept,
      label: dept.departmentName || dept.name || dept,
      departmentHeadName: dept.departmentHeadName,
    })) || [];

  // Get department head options based on selected departments
  const getDepartmentHeadOptions = useCallback((selectedDepartments) => {
    if (!selectedDepartments.length) return [];

    let departmentHeads = new Set();

    selectedDepartments.forEach((dept) => {
      if (dept.departmentHeadName) {
        departmentHeads.add({
          value: dept.departmentHeadName,
          label: dept.departmentHeadName,
        });
      }
    });

    return Array.from(departmentHeads);
  }, []);

  // Fetch departments only once when modal opens
  useEffect(() => {
    if (isOpen && !hasFetchedDepartments && fetchDepartments) {
      fetchDepartments();
      setHasFetchedDepartments(true);
    }
  }, [isOpen, hasFetchedDepartments, fetchDepartments]);

  // Reset hasFetched when modal closes
  useEffect(() => {
    if (!isOpen) {
      setHasFetchedDepartments(false);
    }
  }, [isOpen]);

  // Initialize form data when props change
  useEffect(() => {
    if (isOpen) {
      setFormData({
        title: "",
        district: [],
        block: [],
        department: [],
        departmentHead: [],
      });
      setErrors({});
      setOpenDropdown(null);
    }
  }, [isOpen, districts, blocks]);

  // Handle input changes for title
  const handleInputChange = useCallback(
    (field, value) => {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      if (errors[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: "",
        }));
      }
    },
    [errors]
  );

  // Handle select changes
  const handleSelectChange = (field, selected) => {
    setFormData((prev) => {
      const newFormData = {
        ...prev,
        [field]: selected,
      };

      // Agar department change hua hai, toh department head ko update karo
      if (field === "department") {
        const departmentHeadOptions = getDepartmentHeadOptions(selected);
        newFormData.departmentHead = departmentHeadOptions;
      }

      return newFormData;
    });

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  // Validate form - ONLY TITLE IS REQUIRED NOW
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Thread title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const threadData = {
        title: formData.title.trim(),
        state: "Chhattisgarh",
        district: formData.district.map((opt) => opt.value),
        block: formData.block.map((opt) => opt.value),
        department: formData.department.map((opt) => opt.value),
        departmentHead: formData.departmentHead.map((opt) => opt.value),
      };

      await createThread(threadData);

      onClose();
      setFormData({
        title: "",
        district: [],
        block: [],
        department: [],
        departmentHead: [],
      });
    } catch (error) {
      console.error("Error creating thread:", error);
      setErrors((prev) => ({
        ...prev,
        submit: "Failed to create thread. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle keyboard events and click outside
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      if (openDropdown) {
        setOpenDropdown(null);
      } else {
        onClose();
      }
    }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setOpenDropdown(null);
    };

    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const currentDepartmentHeadOptions = getDepartmentHeadOptions(
    formData.department
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/50 p-4"
      onKeyDown={handleKeyDown}
    >
      <div
        className="bg-gray-900 border border-gray-700 rounded-2xl w-full max-w-2xl h-auto relative shadow-2xl animate-in fade-in-90 zoom-in-90"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Create New Thread</h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors duration-200"
              aria-label="Close modal"
            >
              <X size={20} className="text-gray-400 hover:text-white" />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-4">
          {/* Thread Title */}
          <div>
            <label
              htmlFor="title"
              className="block mb-2 text-sm font-medium text-gray-300"
            >
              Thread Title *
            </label>
            <input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Enter a descriptive thread title..."
              className={`w-full px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-500 border transition-colors duration-200 ${
                errors.title
                  ? "border-red-500"
                  : "border-gray-700 focus:border-blue-500"
              }`}
              autoFocus
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-400">{errors.title}</p>
            )}
          </div>

          {/* Grid Layout for Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* State (Disabled) */}
            <div>
              <label
                htmlFor="state"
                className="block mb-2 text-sm font-medium text-gray-300"
              >
                State
              </label>
              <input
                id="state"
                type="text"
                value="Chhattisgarh"
                disabled
                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-gray-400 border border-gray-700 cursor-not-allowed"
              />
            </div>

            {/* District */}
            <CustomMultiSelect
              label="District"
              options={districtOptions}
              selected={formData.district}
              onSelectChange={(selected) =>
                handleSelectChange("district", selected)
              }
              placeholder="Select districts"
            />

            {/* Block */}
            <CustomMultiSelect
              label="Block"
              options={blockOptions}
              selected={formData.block}
              onSelectChange={(selected) =>
                handleSelectChange("block", selected)
              }
              placeholder="Select blocks"
            />

            {/* Department */}
            <CustomMultiSelect
              label="Department"
              options={departmentOptions}
              selected={formData.department}
              onSelectChange={(selected) =>
                handleSelectChange("department", selected)
              }
              placeholder="Select departments"
            />

            {/* Department Head Dropdown */}
            <CustomMultiSelect
              label="Department Head"
              options={currentDepartmentHeadOptions}
              selected={formData.departmentHead}
              onSelectChange={(selected) =>
                handleSelectChange("departmentHead", selected)
              }
              disabled={currentDepartmentHeadOptions.length === 0}
              placeholder={
                currentDepartmentHeadOptions.length > 0
                  ? "Select department heads"
                  : "First select departments"
              }
            />
          </div>

          {/* Selected Count Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-xs text-gray-400">
            <div>Districts: {formData.district.length} selected</div>
            <div>Blocks: {formData.block.length} selected</div>
            <div>Departments: {formData.department.length} selected</div>
            <div>
              Department Heads: {formData.departmentHead.length} selected
            </div>
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="p-3 rounded-lg bg-red-900/50 border border-red-500">
              <p className="text-sm text-red-400">{errors.submit}</p>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="sticky bottom-0 bg-gray-900 border-t border-gray-700 p-6">
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-medium transition-colors duration-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors duration-200 disabled:opacity-50 flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <span>Create Thread</span>
              )}
            </button>
          </div>

          {/* Keyboard shortcut hint */}
          <div className="mt-3 text-xs text-gray-500 text-center">
            Pro tip: Press{" "}
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded">
              Ctrl + Enter
            </kbd>{" "}
            to quickly create
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateThreadModal;
