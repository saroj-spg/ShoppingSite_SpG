
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { getSearchResults } from "@/store/shop/search-slice";
import { fetchProductDetails, setProductsDetails } from "@/store/shop/products-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { toast } from "react-toastify";

const SearchProducts = () => {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.shopCart.cartItems);
  const productDetails = useSelector((state) => state.shopProducts.productDetails);
  const { searchResults, isLoading, error } = useSelector((state) => state.shopSearch);
  const user = useSelector((state) => state.auth?.user);

  const keyword = searchParams.get("keyword") || "";

 
  const handleAddToCart = async (product) => {
    const userId = user?._id || user?.id;
    if (!userId) {
      toast.error("Please log in to add items to cart.");
      return;
    }

    if (!product || product.totalStock <= 0) {
      toast.error("Sorry, this product is out of stock.");
      return;
    }

    const existingItem = cartItems.find((item) => item.productId === product._id);
    let quantityToAdd = 1;

    if (existingItem) {
      if (existingItem.quantity >= product.totalStock) {
        toast.error("You have reached the maximum stock limit for this product.");
        return;
      }
      quantityToAdd = existingItem.quantity + 1;
    }

    try {
      const res = await dispatch(
        addToCart({ userId, productId: product._id, quantity: quantityToAdd })
      ).unwrap();

      if (res?.success || res?.payload?.success) {
        await dispatch(fetchCartItems(userId));
        toast.success(existingItem ? "Quantity updated in your cart!" : "Added to cart!");
      } else {
        toast.error(res?.message || "Failed to add product to cart");
      }
    } catch (err) {
      toast.error(err.message || "Failed to add product to cart");
    }
  };

  // Product details handlers
  const handleGetProductDetails = (productId) => {
    dispatch(fetchProductDetails(productId));
    setOpenDetailsDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDetailsDialog(false);
    dispatch(setProductsDetails());
  };


  useEffect(() => {
    if (keyword.trim() !== "" && keyword.trim().length > 2) {
      const delayDebounce = setTimeout(() => {
        dispatch(getSearchResults(keyword));
      }, 300);
      return () => clearTimeout(delayDebounce);
    }
  }, [keyword, dispatch]);

  return (
    <div className="container mx-auto md:px-6 px-4 py-8">
      <h2 className="text-xl font-semibold mb-4">Search Results</h2>

      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}

      <ul>
        {searchResults && searchResults.length > 0 ? (
          searchResults.map((product) => (
            <ShoppingProductTile
              key={product._id}
              product={product}
              handleAddToCart={() => handleAddToCart(product)}
              handleGetProductDetails={() => handleGetProductDetails(product._id)}
            />
          ))
        ) : (
          !isLoading && <li>No products found.</li>
        )}
      </ul>

    
      {openDetailsDialog && productDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded max-w-lg w-full relative shadow-lg">
            <button
              onClick={handleCloseDialog}
              className="absolute top-2 right-2 text-2xl font-bold text-gray-700 hover:text-red-600"
            >
              &times;
            </button>

            <h3 className="text-2xl font-bold mb-2">{productDetails.title}</h3>
            <p className="mb-2">{productDetails.description}</p>
            <p className="font-semibold text-lg">
              Price: Rs. {productDetails.salePrice || productDetails.price}
            </p>
            <p className="text-sm text-gray-500">
              Stock: {typeof productDetails.totalStock === "number" ? productDetails.totalStock : "Not available"}
            </p>
            <p className="text-sm text-gray-500">Brand: {productDetails.brand}</p>
            <p className="text-sm text-gray-500">Category: {productDetails.category}</p>

            <button
              onClick={() => {
                handleAddToCart(productDetails);
                handleCloseDialog();
              }}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
              disabled={!productDetails.totalStock}
            >
              {!productDetails.totalStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchProducts;
