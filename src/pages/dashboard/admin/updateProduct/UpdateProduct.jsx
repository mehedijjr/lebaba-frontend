import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../../../components/Loader";
import {
  useFetchProductByIdQuery,
  useUpdateProductMutation,
} from "../../../../redux/features/products/productsApi";
import TextInput from "../addProduct/TextInput";
import SelectInput from "../addProduct/SelectInput";
import UploadImage from "../addProduct/UploadImage";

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
  image: "",
};

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading: loading, error } = useFetchProductByIdQuery(id);
  const [updateProduct, { isLoading: isUpdating }] = useUpdateProductMutation();

  const [product, setProduct] = useState(initialProduct);
  const [newImage, setNewImage] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const productData = data?.data?.product;

    if (productData && !isInitialized) {
      setProduct({
        name: productData.name || "",
        category: productData.category || "",
        description: productData.description || "",
        price: productData.price ?? "",
        color: productData.color || "",
        image: productData.image || "",
      });
      setIsInitialized(true);
    }
  }, [data, isInitialized]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (image) => {
    setNewImage(image);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedPayload = {
      id,
      name: product.name.trim(),
      category: product.category,
      description: product.description.trim(),
      price: Number(product.price),
      color: product.color,
      image: newImage || product.image,
    };

    try {
      await updateProduct(updatedPayload).unwrap();
      alert("Product updated successfully!");
      navigate("/dashboard/manage-products");
    } catch (err) {
      console.error("Failed to update product:", err);
      alert(err?.data?.message || "Failed to update product");
    }
  };

  if (loading) return <Loader />;
  if (error) return <p>Error loading product!</p>;

  return (
    <div className="container mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-6">Update Product</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <TextInput
          label="Product Name"
          name="name"
          placeholder="Ex: Diamond Earrings"
          value={product.name}
          onChange={handleChange}
        />

        <SelectInput
          label="Category"
          name="category"
          value={product.category}
          onChange={handleChange}
          options={categories}
        />

        <SelectInput
          label="Color"
          name="color"
          value={product.color}
          onChange={handleChange}
          options={colors}
        />

        <TextInput
          label="Price"
          name="price"
          type="number"
          placeholder="50"
          value={product.price}
          onChange={handleChange}
        />

        <UploadImage
          name="image"
          id="image"
          value={newImage || product.image}
          setImage={handleImageChange}
          placeholder="Upload a product image"
        />

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700"
          >
            Description
          </label>
          <textarea
            rows={6}
            name="description"
            id="description"
            value={product.description}
            placeholder="Write a product description"
            onChange={handleChange}
            className="add-product-InputCSS"
          />
        </div>

        <div>
          <button
            type="submit"
            className="add-product-btn"
            disabled={isUpdating}
          >
            {isUpdating ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProduct;
