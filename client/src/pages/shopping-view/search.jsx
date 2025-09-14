import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { getSearchResults } from "@/store/shop/search-slice";
import { fetchProductDetails } from "@/store/shop/products-slice";
import { addToCart } from "@/store/shop/cart-slice";

const SearchProducts = () => {
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.shopCart.cartItems);
  const productDetails = useSelector((state) => state.shopProducts.productDetails);
  const { searchResults, isLoading, error } = useSelector((state) => state.shopSearch);
  const user = useSelector((state) => state.auth?.user); // logged-in user check

  const keyword = searchParams.get("keyword") || "";

  const handleAddToCart = (productId, totalStock) => {
    if (!user) {
      alert("Please log in to add items to cart.");
      return;
    }

    const existingItem = cartItems.find((item) => item.productId === productId);

    if (existingItem) {
      if (existingItem.quantity < totalStock) {
        dispatch(addToCart({ productId, quantity: existingItem.quantity + 1 }));
      } else {
        alert("You have reached the maximum stock limit for this item.");
      }
    } else {
      dispatch(addToCart({ productId, quantity: 1 }));
    }
  };

  const handleGetProductDetails = (productId) => {
    dispatch(fetchProductDetails(productId));
    setOpenDetailsDialog(true);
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
      <div>
        <h2 className="text-xl font-semibold mb-4">Search Results</h2>

        {isLoading && <p>Loading...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        <ul>
          {searchResults && searchResults.length > 0 ? (
            searchResults.map((product) => (
              <ShoppingProductTile
                key={product._id}
                product={product}
                handleAddToCart={() => handleAddToCart(product._id, product.stock || 0)}
                handleGetProductDetails={() => handleGetProductDetails(product._id)}
              />
            ))
          ) : (
            !isLoading && <li>No products found.</li>
          )}
        </ul>
      </div>

      {/* Product Details Modal */}
      {openDetailsDialog && productDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded max-w-lg w-full relative shadow-lg">
            <button
              onClick={() => setOpenDetailsDialog(false)}
              className="absolute top-2 right-2 text-2xl font-bold text-gray-700 hover:text-red-600"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold mb-2">{productDetails.title}</h3>
            <p className="mb-2">{productDetails.description}</p>
            <p className="font-semibold text-lg">Price: Rs. {productDetails.price}</p>
            <p className="text-sm text-gray-500">
              Stock: {typeof productDetails.totalStock === "number" ? productDetails.totalStock : "Not available"}
            </p>
            <p className="text-sm text-gray-500">Brand: {productDetails.brand}</p>
            <p className="text-sm text-gray-500">Category: {productDetails.category}</p>

            {/* Add to Cart Button in modal */}
            <button
              onClick={() => {
                if (typeof productDetails.totalStock !== "number" || productDetails.totalStock <= 0) {
                  alert("Sorry, this product is out of Stock.");
                  return;
                }
                handleAddToCart(productDetails._id, productDetails.totalStock);
              }}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchProducts;
