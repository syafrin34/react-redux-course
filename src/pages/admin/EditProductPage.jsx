import { ProductForm } from "@/components/forms/ProductForm";
import DashboardLayout from "@/components/layout/DashboardLayout";
const EditProductPage = (values) => {
  const handleEditProduct = (values) => {
    console.log(values);
  };
  return (
    <DashboardLayout title="Edit product" description="Editing product">
      <ProductForm
        cardTitle="Edit Product"
        onSubmit={handleEditProduct}
        buttonTitle="Update"
      ></ProductForm>
    </DashboardLayout>
  );
};
export default EditProductPage;
