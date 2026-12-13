import { useState } from "react";
import { useUpdateUserRoleMutation } from "../../../../redux/features/auth/authApi";

const UpdateUsersModal = ({ user, onClose, onRoleUpdate }) => {
  const [role, setRole] = useState(user?.role || "user");
  const [updateUserRole, { isLoading }] = useUpdateUserRoleMutation();

  const handleUpdateRole = async () => {
    try {
      const targetUserId = user?._id || user?.userId;
      await updateUserRole({ userId: targetUserId, role }).unwrap();
      alert("User role updated successfully!");
      onRoleUpdate?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to update user role", error);
      alert("Failed to update user role");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-lg font-semibold text-gray-900 sm:text-xl">
          Edit User!
        </h2>

        <div className="mb-4 space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Email:
          </label>
          <input
            type="text"
            value={user?.email || ""}
            readOnly
            className="block w-full rounded-md border border-gray-300 bg-gray-100 px-3.5 py-2.5 text-sm text-gray-700 focus:outline-none sm:px-4"
          />
        </div>

        <div className="mb-4 space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Role:
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="block w-full rounded-md border border-gray-300 bg-gray-100 px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none sm:px-4"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="flex flex-col-reverse gap-2 pt-4 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full cursor-pointer rounded-md bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300 sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleUpdateRole}
            disabled={isLoading}
            className="w-full cursor-pointer rounded-md bg-indigo-500 px-6 py-2 text-sm font-medium text-white hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateUsersModal;
