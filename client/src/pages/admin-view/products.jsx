import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import ProductImageUpload from "@/components/admin-view/image-upload";
import CommonForm from "@/components/common/form";
import { Button } from "@/components/ui/button";
import AdminProductTile from "./product-tile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { addProductFormElements } from "@/config";
import { addNewProduct, deleteProduct, editProduct, fetchAllProducts } from "@/store/admin/products-slice";

const initialFormData = {
  image: "",
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
};

const AdminProducts = () => {
  const [openCreateProductsDialog, setOpenCreateProductsDialog] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);

  const { productList } = useSelector((state) => state.adminProducts);
  const dispatch = useDispatch();

  const onSubmit = async (e) => {
    e.preventDefault();
    let result;

    if (imageFile) {
      const formDataToSend = new FormData();
      formDataToSend.append("image", imageFile);
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== "image") formDataToSend.append(key, value);
      });

      if (currentEditedId !== null) {
        result = await dispatch(editProduct({ id: currentEditedId, formData: formDataToSend }));
      } else {
        result = await dispatch(addNewProduct(formDataToSend));
      }
    } else {
      let dataToSend = { ...formData };
      if (!uploadedImageUrl && currentEditedId !== null) {
        const existingProduct = productList.find(p => p._id === currentEditedId);
        if (existingProduct) {
          dataToSend.image = existingProduct.image || "";
        }
      } else {
        dataToSend.image = uploadedImageUrl;
      }

      if (!dataToSend.image) {
        toast.error("Please upload an image.");
        return;
      }

      if (currentEditedId !== null) {
        result = await dispatch(editProduct({ id: currentEditedId, formData: dataToSend }));
      } else {
        result = await dispatch(addNewProduct(dataToSend));
      }
    }

    if (result?.payload?.success) {
      toast.success(
        result?.payload?.message ||
          (currentEditedId ? "Product updated successfully!" : "Product added successfully!")
      );
    } else {
      toast.error(
        result?.payload?.message ||
          (currentEditedId ? "Failed to update product." : "Failed to add product.")
      );
    }

    setOpenCreateProductsDialog(false);
    setFormData(initialFormData);
    setUploadedImageUrl("");
    setImageFile(null);
    setCurrentEditedId(null);
  };

  function handleDeleteProduct(getCurrentProductId) {
    const id = getCurrentProductId;
    dispatch(deleteProduct(id))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchAllProducts());
          toast.success(data?.payload?.message || "Product deleted successfully!");
        } else {
          toast.error(data?.payload?.message || "Failed to delete product.");
        }
      })
      .catch(() => {
        toast.error("An error occurred while deleting the product.");
      });
  }

  function isFormValid() {
    const allFieldsFilled = Object.entries(formData)
      .filter(([key]) => key !== "image" && key !== "brand")
      .every(([_, value]) => value?.toString().trim() !== "");

    const validNumbers =
      !isNaN(formData.price) &&
      !isNaN(formData.salePrice) &&
      !isNaN(formData.totalStock) &&
      Number(formData.price) > 0 &&
      Number(formData.salePrice) >= 0 &&
      Number(formData.totalStock) >= 0;

    const imageUploaded = !!imageFile || uploadedImageUrl?.trim() !== "" || (currentEditedId !== null && !!formData.image);

    return allFieldsFilled && validNumbers && imageUploaded;
  }

  useEffect(() => {
    if (!productList.length) {
      dispatch(fetchAllProducts());
    }
  }, [dispatch, productList.length]);

  return (
    <Fragment>
      <div className="mb-4 w-full flex justify-end pr-2">
        <Button
          onClick={() => setOpenCreateProductsDialog(true)}
          className="shadow-md px-5 py-2 text-sm font-medium rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
        >
          Add Product
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productList && productList.length > 0 ? (
          productList.map((product) => (
            <AdminProductTile
              key={product._id}
              product={product}
              setFormData={setFormData}
              setOpenCreateProductsDialog={setOpenCreateProductsDialog}
              setCurrentEditedId={setCurrentEditedId}
              handleDeleteProduct={handleDeleteProduct}
            />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No products found</p>
        )}
      </div>

      <Sheet
        open={openCreateProductsDialog}
        onOpenChange={(isOpen) => {
          setOpenCreateProductsDialog(isOpen);
          if (!isOpen) {
            setFormData(initialFormData);
            setUploadedImageUrl("");
            setImageFile(null);
            setCurrentEditedId(null);
          }
        }}
      >
        <SheetContent className="w-full max-w-md overflow-auto bg-white/95 backdrop-blur-md shadow-lg rounded-l-xl px-6 py-6">
          <SheetHeader>
            <SheetTitle className="text-lg font-semibold text-gray-800">
              {currentEditedId ? "Edit Product" : "Add New Product"}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Use this form to add a new product to your store.
            </SheetDescription>
          </SheetHeader>

          <ProductImageUpload
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            imageLoadingState={imageLoadingState}
            setImageLoadingState={setImageLoadingState}
            isEditMode={currentEditedId !== null}
          />

          <div className="py-4">
            <CommonForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={onSubmit}
              buttonText={currentEditedId ? "Update Product" : "Add Product"}
              formControls={addProductFormElements}
              isBtnDisabled={!isFormValid()}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
};

export default AdminProducts;
