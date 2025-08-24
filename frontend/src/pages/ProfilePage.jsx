import React, { useEffect, useState } from "react";
import { Camera } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

const ProfilePage = () => {
  const { authUser, updateprofile, isUpdatingProfile } = useAuthStore();

  const [formData, setFormData] = useState({
    fullName: authUser?.fullName || "",
    profilePic: authUser?.profilePic || "",
  });
  const [avatarFile, setAvatarFile] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setAvatarFile(file);
      setFormData((prev) => ({ ...prev, profilePic: base64String }));
    };
    reader.readAsDataURL(file);
  };

  // No cleanup needed for base64 strings as they don't create object URLs
  useEffect(() => {
    // Base64 strings don't require cleanup like blob URLs do
    // This effect can be removed or used for other cleanup if needed
  }, [formData.profilePic]);

  const handleSubmit = async () => {
    updateprofile(formData);
  };

  return (
     <div className="flex flex-col items-center justify-center min-h-screen overflow-y-auto mt-10">
      <div className="w-full max-w-md card card-dash border-primary bg-base-100 items-center text-center p-6">
        <h1 className="text-xl font-semibold mb-2">Profile</h1>
        <p className="mb-4">Your profile information</p>

        {/* Avatar */}
        <div className="relative mb-4">
          <div className="avatar ">
            <div className="ring-primary bg-primary w-28 rounded-full ring-2 ring-offset-2 overflow-hidden">
              <img
                src={
                  formData.profilePic ||
                  "https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
                }
                alt="profile"
              />
            </div>
          </div>

          {/* Camera Icon Overlay */}
          <label
            htmlFor="upload"
            className="absolute bottom-1 right-1 bg-base-100 rounded-full p-1 cursor-pointer"
            title="Upload new photo"
          >
            <Camera className="w-5 h-5" />
          </label>
          <input
            id="upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4 w-full items-center justify-center">
          {/* Full Name */}
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend text-left">Full Name</legend>
            <input
              type="text"
              className="input w-full"
              value={formData.fullName}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, fullName: e.target.value }))
              }
              placeholder="Enter your full name"
            />
          </fieldset>

          {/* Email (non-editable) */}
          <fieldset className="fieldset w-full">
            <legend className="fieldset-legend text-left">Email</legend>
            <input
              type="email"
              className="input w-full"
              value={authUser?.email || ""}
              readOnly
            />
            <p className="label">Email is not editable</p>
          </fieldset>

          {/* Submit */}
          <button
            type="button"
            onClick={handleSubmit}
            className={`btn w-full mt-2 ${isUpdatingProfile ? "loading" : ""}`}
            disabled={isUpdatingProfile}
          >
            {isUpdatingProfile ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
      {/* Member Info */}
      <div role="alert" className="alert border-dashed border-primary alert-outline mt-2 w-md">
        <span>
          Member since{" "}
          {new Date(authUser?.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
      <div role="alert" className="alert border-dashed border-primary  alert-outline mt-2 w-md">
        <span>
          Last updated{" "}
          {new Date(authUser?.updatedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
  );
};

export default ProfilePage;
