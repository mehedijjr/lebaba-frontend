import { useState } from "react";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
import UploadImage from "./UploadImage";
import { useAddProductMutation } from "../../../../redux/features/products/productsApi";
import { useSelector } from "react-redux";

const categories = [
  { label: "Select Category", value: "" },
  { label: "Accessories", value: "accessories" },
  { label: "Dress", value: "dress" },
  { label: "Jewellery", value: "jewellery" },
  { label: "Cosmetics", value: "cosmetics" },
];

const colors = [
  { label: "Select Color", value: "" },
  { label: "Black", value: "black" },
  { label: "Red", value: "red" },
  { label: "Gold", value: "gold" },
  { label: "Blue", value: "blue" },
  { label: "Silver", value: "silver" },
  { label: "Beige", value: "beige" },
  { label: "Green", value: "green" },
];

const initialProduct = {
  name: "",
  category: "",
  description: "",
  price: "",
  color: "",
};

const AddProduct = () => {
  const [product, setProduct] = useState(initialProduct);
  const [image, setImage] = useState("");

  const [addProduct, { isLoading: loading }] = useAddProductMutation();
  const { user } = useSelector((state) => state.auth);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = user?.userId || user?._id;

    const trimmedName = product.name.trim();
    const trimmedDescription = product.description.trim();
    const numericPrice = Number(product.price);

    // Validate all fields
    if (
      !trimmedName ||
      !product.category ||
      !product.color ||
      !trimmedDescription ||
      product.price.trim() === "" ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0
    ) {
      alert("Please fill in all fields. Price must be greater than 0.");
      return;
    }

    // Validate image
    if (!image) {
      alert("Please upload a product image first!");
      return;
    }

    // Validate user
    if (!userId) {
      alert("User session not found. Please log in again.");
      return;
    }

    const productData = {
      name: trimmedName,
      category: product.category,
      description: trimmedDescription,
      price: numericPrice,
      color: product.color,
      image,
      author: userId,
    };

    try {
      await addProduct(productData).unwrap();

      alert("Product added successfully!");

      setProduct(initialProduct);
      setImage("");
    } catch (error) {
      console.error("Failed to add product:", error);

      alert(error?.data?.message || error?.message || "Failed to add product!");
    }
  };

  return (
    <div className="container mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <TextInput
          type="text"
          label="Product Name"
          name="name"
          placeholder="Ex: Diamond Earrings"
          value={product.name}
          onChange={handleChange}
          required
        />

        <SelectInput
          label="Category"
          name="category"
          value={product.category}
          onChange={handleChange}
          options={categories}
          required
        />

        <SelectInput
          label="Color"
          name="color"
          value={product.color}
          onChange={handleChange}
          options={colors}
          required
        />

        <TextInput
          type="number"
          label="Price"
          name="price"
          placeholder="Enter product price"
          value={product.price}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <UploadImage
          label="Image"
          name="image"
          id="image"
          value={image}
          placeholder="Upload Image"
          setImage={setImage}
          className="w-full h-64 object-cover rounded-md"
        />

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-600"
          >
            Description
          </label>

          <textarea
            name="description"
            id="description"
            placeholder="Enter product description"
            rows={6}
            value={product.description}
            onChange={handleChange}
            required
            className="add-product-InputCSS resize-none"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className="add-product-btn disabled:opacity-60"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
