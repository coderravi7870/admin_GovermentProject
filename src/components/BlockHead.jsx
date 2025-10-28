import { Layers, User, Mail, Lock, ChevronDown } from "lucide-react";
import { useState, useEffect, useContext } from "react";
import { adminContext } from "../store/CreateMasterContext";

const BlockHeadForm = () => {
  const { blocks, getBlocks, assignBlockHead, loading } =
    useContext(adminContext);

  const [formData, setFormData] = useState({
    blockName: "",
    blockHeadName: "",
    blockHeadEmail: "",
    blockHeadPassword: "",
  });

  const [showBlockDropdown, setShowBlockDropdown] = useState(false);

  useEffect(() => {
    getBlocks(); // fetch blocks from database
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await assignBlockHead(formData);
    if (success) {
      setFormData({
        blockName: "",
        blockHeadName: "",
        blockHeadEmail: "",
        blockHeadPassword: "",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Block Dropdown */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Block *
        </label>
        <div className="relative">
          <Layers className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
          <div
            className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl cursor-pointer bg-white"
            onClick={() => setShowBlockDropdown(!showBlockDropdown)}
          >
            {formData.blockName || "Select block"}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          {showBlockDropdown && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-xl mt-1 shadow-lg z-20 max-h-60 overflow-y-auto">
              {blocks.length === 0 ? (
                <div className="px-4 py-3 text-gray-500">No blocks found</div>
              ) : (
                blocks.map((block) => (
                  <div
                    key={block._id}
                    className="px-4 py-3 hover:bg-purple-50 cursor-pointer border-b border-gray-100"
                    onClick={() => {
                      setFormData({ ...formData, blockName: block.blockName });
                      setShowBlockDropdown(false);
                    }}
                  >
                    {block.blockName}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Block Head Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Block Head Name *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={formData.blockHeadName}
            onChange={(e) =>
              setFormData({ ...formData, blockHeadName: e.target.value })
            }
            placeholder="Enter block head name"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>
      </div>

      {/* Block Head Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Block Head Email *
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.blockHeadEmail}
            onChange={(e) =>
              setFormData({ ...formData, blockHeadEmail: e.target.value })
            }
            placeholder="Enter block head email"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>
      </div>

      {/* Block Head Password */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Block Head Password *
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={formData.blockHeadPassword}
            onChange={(e) =>
              setFormData({ ...formData, blockHeadPassword: e.target.value })
            }
            placeholder="Enter block head password"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-medium hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create Head"}
        </button>
        <button
          type="button"
          onClick={() =>
            setFormData({
              blockName: "",
              blockHeadName: "",
              blockHeadEmail: "",
              blockHeadPassword: "",
            })
          }
          className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default BlockHeadForm;
