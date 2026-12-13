import { useState } from "react";
import axios from "axios";
import getBaseUrl from "../../../../utils/getBaseUrl";

const UploadImage = ({ label, name, id, value, placeholder, setImage }) => {
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");

  const convertBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);
      fileReader.onload = () => resolve(fileReader.result);
      fileReader.onerror = (error) => reject(error);
    });
  };

  const uploadSingleImage = async (base64) => {
    try {
      setLoading(true);

      const res = await axios.post(`${getBaseUrl()}/upload-image`, {
        image: base64,
      });

      const imageUrl = res.data.url;

      setUrl(imageUrl);
      setImage(imageUrl);

      alert("Image uploaded successfully!");
    } catch (error) {
      console.error(
        "Image upload failed:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  const uploadImage = async (e) => {
    const files = e.target.files;

    if (files.length === 1) {
      const base64 = await convertBase64(files[0]);
      uploadSingleImage(base64);
      return;
    }

    const base64s = [];

    for (let i = 0; i < files.length; i++) {
      const base = await convertBase64(files[i]);
      base64s.push(base);
    }
  };

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-600">
        {label}
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={uploadImage}
        name={name}
        id={name}
        disabled={loading}
        aria-label={label}
        className="mt-2 block w-full rounded-lg border border-gray-300 bg-white text-sm text-gray-600 shadow-sm transition file:mr-4 file:border-0 file:border-r file:border-gray-300 file:bg-gray-50 file:px-4 file:py-2.5 file:font-medium file:text-gray-700 file:cursor-pointer hover:border-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      />
      {loading && (
        <div className="mt-2 text-sm text-blue-600">
          <p>Uploading...</p>
        </div>
      )}
      {url && (
        <div>
          <p>Image Uploaded successfully</p>
          <img src={url} alt="Image" />
        </div>
      )}
    </div>
  );
};

export default UploadImage;
