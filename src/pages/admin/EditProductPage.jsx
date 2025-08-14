import { ProductForm } from "@/components/forms/ProductForm";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { axiosInstance } from "@/lib/axios";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const EditProductPage = (values) => {
  // const handleEditProduct = (values) => {
  //   console.log(values);
  // };
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: 0,
    url: "",
    stock: 0,
    id: 0,
  });
  const params = useParams();
  const fetchProduct = async () => {
    try {
      const response = await axiosInstance.get("/products/" + params.productId);
      setProduct(response.data);
      console.log(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditProduct = async (values) => {
    try {
      const response = await axiosInstance.patch(
        "/products/" + params.productId,
        {
          name: values.name,
          price: values.price,
          stock: values.stock,
          url: values.imageUrl,
        }
      );
      alert("product created");
      navigate("/admin/products");
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);
  return (
    <DashboardLayout title="Edit product" description="Editing product">
      {product.id ? (
        <ProductForm
          cardTitle={"Editing " + product.name}
          onSubmit={handleEditProduct}
          buttonTitle="Update"
          defaultName={product.name}
          defaultPrice={product.price}
          defaultStock={product.stock}
          defaultImageUrl={product.url}
        ></ProductForm>
      ) : null}
    </DashboardLayout>
  );
};
export default EditProductPage;
