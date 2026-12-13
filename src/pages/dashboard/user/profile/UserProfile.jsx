import { useState } from "react";
import avaterImg from "../../../../assets/avatar.png";
import { PiSquareHalfDuotone } from "react-icons/pi";
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { useEditProfileMutation } from "../../../../redux/features/auth/authApi";
import { setUser } from "../../../../redux/features/auth/authSlice";

const UserProfile = () => {
  const { user } = useSelector((state) => state.auth);
  const resolvedUserId = user?.userId || user?._id || user?.id || "";

  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    profileImage: "",
    bio: "",
    profession: "",
    userId: "",
  });

  const openModal = () => {
    setFormData({
      username: user?.username || "",
      profileImage: user?.profileImage || "",
      bio: user?.bio || "",
      profession: user?.profession || "",
      userId: resolvedUserId,
    });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [editProfile] = useEditProfileMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const targetId = formData.userId || resolvedUserId;
    if (!targetId) {
      alert("User ID missing!");
      return;
    }

    const updatedUser = {
      username: formData.username?.trim() || "",
      profileImage: formData.profileImage || "",
      bio: formData.bio?.trim() || "",
      profession: formData.profession?.trim() || "",
      userId: targetId,
    };

    try {
      const res = await editProfile({
        id: targetId,
        profileData: updatedUser,
      }).unwrap();
      dispatch(setUser(res.data));
      alert("Profile updated Successfully!");
      setIsModalOpen(false);
    } catch (err) {
      console.log("Error status:", err?.status, "data:", err?.data);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <div>
        <div className="flex flex-col sm:flex-row items-center mb-4">
          <img
            src={user?.profileImage || avaterImg}
            alt="User avatar"
            className="w-32 h-32 object-cover rounded-full ring"
          />
          <div className="ml-6 space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold">
              Username: {user?.username || "N/A"}
            </h2>
            <p className="text-gray-700">User Bio: {user?.bio || "N/A"}</p>
            <p className="text-gray-700">
              Profession: {user?.profession || "N/A"}
            </p>
          </div>
          <button
            type="button"
            onClick={openModal}
            aria-label="Edit profile"
            className="ml-auto text-blue-500 hover:text-blue-600 transition-colors duration-200 cursor-pointer"
          >
            <PiSquareHalfDuotone size={24} />
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
            className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close edit profile dialog"
              className="absolute right-3 top-3 cursor-pointer text-gray-500 hover:text-gray-700"
            >
              <IoMdClose size={24} />
            </button>

            <h2
              id="edit-profile-title"
              className="mb-4 text-xl font-bold sm:text-2xl"
            >
              Edit Profile
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Username
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Profile Image
                <input
                  type="text"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Bio
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={3}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Profession
                <input
                  type="text"
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </label>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
