// import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
// import React, { useState, useEffect } from "react";
// import { Button } from "../ui/button";
// import { Separator } from "@radix-ui/react-dropdown-menu";
// import { Avatar, AvatarFallback } from "../ui/avatar";
// import { StarIcon } from "lucide-react";
// import { Input } from "../ui/input";
// import { useDispatch, useSelector } from "react-redux";
// import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
// import { toast } from "react-toastify";
// import { setProductsDetails } from "@/store/shop/products-slice";

// const fallbackImg = "/no-image.png";

// const getFullImageUrl = (image) => {
//   if (!image || image.trim() === "") return fallbackImg;
//   return image.startsWith("http") ? image : `http://localhost:5000${image}`;
// };

// const ProductDetailsDialog = ({ open, setOpen, productDetails }) => {
//   const dispatch = useDispatch();
//   const user = useSelector((state) => state.auth.user);
//   const cartItems = useSelector((state) => state.shopCart.cartItems);

//   const [imgSrc, setImgSrc] = useState(() =>
//     getFullImageUrl(productDetails?.data?.image || productDetails?.image)
//   );

//   const [reviews, setReviews] = useState([]);
//   const [newComment, setNewComment] = useState("");
//   const [loadingReviews, setLoadingReviews] = useState(false);

//   useEffect(() => {
//     if (productDetails) {
//       setImgSrc(getFullImageUrl(productDetails?.data?.image || productDetails?.image));
//     }
//   }, [productDetails, open]);

//   const details = productDetails?.data ? productDetails.data : productDetails;
//   const stock = Number(details?.totalStock || 0);

//   // Fetch product reviews
//   useEffect(() => {
//     const fetchReviews = async () => {
//       if (!details?._id) return;
//       setLoadingReviews(true);
//       try {
//         const res = await fetch(`http://localhost:5000/api/reviews/${details._id}`);
//         const data = await res.json();
//         if (data.success) {
//           setReviews(data.data);
//         }
//       } catch (err) {
//         console.error("Error fetching reviews", err);
//       } finally {
//         setLoadingReviews(false);
//       }
//     };

//     fetchReviews();
//   }, [details?._id]);

//   const handleAddToCart = async (productId) => {
//     const items = cartItems?.items || [];
//     const existingItem = items.find((item) => item.productId === productId);

//     if (existingItem && existingItem.quantity + 1 > stock) {
//       toast.error(`Only ${existingItem.quantity} quantity can be added to this product`);
//       return;
//     }

//     const res = await dispatch(addToCart({ userId: user?.id, productId, quantity: 1 }));

//     if (res?.payload?.success) {
//       dispatch(fetchCartItems(user?.id));
//       toast.success(res.payload.message || "Product added to cart successfully");
//     } else {
//       toast.error(res?.payload?.message || "Failed to add product to cart");
//     }
//   };

//   const handleDialogClose = () => {
//     setOpen(false);
//     dispatch(setProductsDetails());
//   };

//   const handleSubmitReview = async (e) => {
//     e.preventDefault();
//     if (!user || !user.id || !newComment.trim()) {
//       toast.error("Please log in and write a comment");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/reviews", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           productId: details._id,
//           userId: user.id,
//           username: user.name || "Anonymous",
//           rating: 5, // Static for now. You can add dynamic stars later
//           comment: newComment,
//         }),
//       });

//       const data = await res.json();
//       if (data.success) {
//         setReviews((prev) => [data.data, ...prev]);
//         setNewComment("");
//         toast.success("Review submitted successfully");
//       } else {
//         toast.error(data.message || "Failed to submit review");
//       }
//     } catch (err) {
//       console.error("Error submitting review", err);
//       toast.error("Something went wrong");
//     }
//   };

//   if (!productDetails) {
//     return (
//       <Dialog open={open} onOpenChange={handleDialogClose}>
//         <DialogContent className="bg-white rounded-xl shadow-xl p-8 w-[90vw] max-w-md">
//           <DialogTitle className="text-xl font-semibold text-center mb-6">
//             Loading Product Details
//           </DialogTitle>
//           <div className="flex flex-col items-center justify-center h-48">
//             <span className="animate-spin rounded-full h-10 w-10 border-b-4 border-blue-600 mb-4"></span>
//             <span className="text-lg text-gray-500">Loading product details...</span>
//           </div>
//         </DialogContent>
//       </Dialog>
//     );
//   }

//   const hasSale =
//     Number(details.salePrice) > 0 && Number(details.salePrice) < Number(details.price);

//   return (
//     <Dialog open={open} onOpenChange={handleDialogClose}>
//       <DialogContent
//         className="
//           bg-white rounded-xl shadow-2xl
//           grid grid-cols-1 md:grid-cols-2 gap-8 p-6
//           max-w-[95vw] md:max-w-[85vw] lg:max-w-[70vw]
//           max-h-[90vh] overflow-y-auto
//           "
//         style={{ overscrollBehavior: "contain" }}
//       >
//         <DialogTitle className="col-span-1 md:col-span-2 text-3xl font-extrabold tracking-tight text-gray-900 mb-6 text-center">
//           {details.title}
//         </DialogTitle>

//         {/* Image Section */}
//         <div className="relative rounded-lg border border-gray-300 shadow-md overflow-hidden bg-gray-100 flex items-center justify-center p-4 max-h-[400px]">
//           <img
//             src={imgSrc}
//             alt={details.title}
//             className="object-cover rounded-lg max-w-full max-h-[400px] transition-transform duration-300 hover:scale-105"
//             onError={() => setImgSrc(fallbackImg)}
//             loading="lazy"
//             draggable={false}
//           />
//           {stock === 0 ? (
//             <span className="absolute top-3 right-3 bg-red-700 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg select-none">
//               OUT OF STOCK
//             </span>
//           ) : stock < 10 ? (
//             <span className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg select-none">
//               Only {stock} left
//             </span>
//           ) : null}
//           {hasSale && (
//             <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg select-none">
//               SALE
//             </span>
//           )}
//         </div>

//         {/* Details Section */}
//         <div className="flex flex-col justify-between">
//           <div>
//             <p className="text-gray-700 text-md leading-relaxed mb-5 whitespace-pre-line min-h-[100px]">
//               {details.description || "No description available."}
//             </p>

//             <div className="flex items-center gap-4 mb-6">
//               <span
//                 className={`text-3xl font-bold ${
//                   hasSale ? "line-through text-gray-400" : "text-green-700"
//                 }`}
//               >
//                 Rs.{Number(details.price).toFixed(2)}
//               </span>

//               {hasSale && (
//                 <span className="text-3xl font-extrabold text-red-600 drop-shadow-md">
//                   Rs.{Number(details.salePrice).toFixed(2)}
//                 </span>
//               )}
//             </div>

//             <div className="flex items-center gap-2 mb-8">
//               <div className="flex items-center gap-1">
//                 {[...Array(5)].map((_, i) => (
//                   <StarIcon
//                     key={i}
//                     className="w-6 h-6 fill-yellow-400 stroke-yellow-500"
//                     aria-hidden="true"
//                   />
//                 ))}
//               </div>
//               <span className="text-sm text-gray-500">(4.5 rating)</span>
//             </div>

//             <Button
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
//               onClick={() => handleAddToCart(details._id || details.productId)}
//               disabled={stock === 0}
//               aria-disabled={stock === 0}
//             >
//               {stock === 0 ? "Out of Stock" : "Add to Cart"}
//             </Button>
//           </div>

//           <Separator className="my-8" />

//           {/* Reviews Section */}
//           <div className="max-h-[280px] overflow-y-auto pr-2">
//             <h2 className="text-2xl font-semibold mb-6 text-gray-900">Reviews</h2>
//             <div className="space-y-6">
//               {loadingReviews ? (
//                 <p className="text-gray-500 italic">Loading reviews...</p>
//               ) : reviews.length === 0 ? (
//                 <p className="text-gray-500 italic">No reviews yet.</p>
//               ) : (
//                 reviews.map((review) => (
//                   <div className="flex gap-4" key={review._id}>
//                     <Avatar className="w-12 h-12 border-2 border-gray-300 shadow-sm">
//                       <AvatarFallback>{review.username?.[0] || "U"}</AvatarFallback>
//                     </Avatar>
//                     <div className="flex flex-col gap-1">
//                       <div className="flex items-center justify-between">
//                         <h3 className="font-semibold text-gray-800">{review.username}</h3>
//                         <div className="flex gap-1">
//                           {[...Array(5)].map((_, i) => (
//                             <StarIcon
//                               key={i}
//                               className={`w-4 h-4 ${
//                                 i < review.rating
//                                   ? "fill-yellow-400 stroke-yellow-500"
//                                   : "stroke-gray-300"
//                               }`}
//                               aria-hidden="true"
//                             />
//                           ))}
//                         </div>
//                       </div>
//                       <p className="text-gray-600 italic">{review.comment}</p>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>

//             <form className="mt-6 flex gap-3" onSubmit={handleSubmitReview}>
//               <Input
//                 value={newComment}
//                 onChange={(e) => setNewComment(e.target.value)}
//                 placeholder="Write a review..."
//                 className="bg-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 flex-grow"
//               />
//               <Button
//                 type="submit"
//                 className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//               >
//                 Submit
//               </Button>
//             </form>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ProductDetailsDialog;

import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { StarIcon } from "lucide-react";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { toast } from "react-toastify";
import { setProductsDetails } from "@/store/shop/products-slice";

const fallbackImg = "/no-image.png";

const getFullImageUrl = (image) => {
  if (!image || image.trim() === "") return fallbackImg;
  return image.startsWith("http") ? image : `http://localhost:5000${image}`;
};

const ProductDetailsDialog = ({ open, setOpen, productDetails }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.shopCart.cartItems);

  const [imgSrc, setImgSrc] = useState(() =>
    getFullImageUrl(productDetails?.data?.image || productDetails?.image)
  );

  const [reviews, setReviews] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [selectedRating, setSelectedRating] = useState(5); // dynamic rating

  useEffect(() => {
    if (productDetails) {
      setImgSrc(getFullImageUrl(productDetails?.data?.image || productDetails?.image));
    }
  }, [productDetails, open]);

  const details = productDetails?.data ? productDetails.data : productDetails;
  const stock = Number(details?.totalStock || 0);

  // Fetch product reviews
  useEffect(() => {
    const fetchReviews = async () => {
      if (!details?._id) return;
      setLoadingReviews(true);
      try {
        const res = await fetch(`http://localhost:5000/api/shop/reviews/${details._id}`);
        const data = await res.json();
        if (data.success) {
          setReviews(data.data);
        }
      } catch (err) {
        console.error("Error fetching reviews", err);
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchReviews();
  }, [details?._id]);

  const handleAddToCart = async (productId) => {
    const items = cartItems?.items || [];
    const existingItem = items.find((item) => item.productId === productId);

    if (existingItem && existingItem.quantity + 1 > stock) {
      toast.error(`Only ${existingItem.quantity} quantity can be added to this product`);
      return;
    }

    const res = await dispatch(addToCart({ userId: user?.id, productId, quantity: 1 }));

    if (res?.payload?.success) {
      dispatch(fetchCartItems(user?.id));
      toast.success(res.payload.message || "Product added to cart successfully");
    } else {
      toast.error(res?.payload?.message || "Failed to add product to cart");
    }
  };

  const handleDialogClose = () => {
    setOpen(false);
    dispatch(setProductsDetails());
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user || !user.id || !newComment.trim()) {
      toast.error("Please log in and write a comment");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/shop/reviews/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: details._id,
          userId: user.id,
          username: user.name || "Anonymous",
          rating: selectedRating,
          comment: newComment.trim(),
        }),
      });

      const data = await res.json();

      if (data.success) {
        setReviews((prev) => [data.data, ...prev]);
        setNewComment("");
        setSelectedRating(5);
        toast.success("Review submitted successfully");
      } else {
        toast.error(data.message || "Failed to submit review");
      }
    } catch (err) {
      console.error("Error submitting review", err);
      toast.error("Something went wrong");
    }
  };

  if (!productDetails) {
    return (
      <Dialog open={open} onOpenChange={handleDialogClose}>
        <DialogContent className="bg-white rounded-xl shadow-xl p-8 w-[90vw] max-w-md">
          <DialogTitle className="text-xl font-semibold text-center mb-6">
            Loading Product Details
          </DialogTitle>
          <div className="flex flex-col items-center justify-center h-48">
            <span className="animate-spin rounded-full h-10 w-10 border-b-4 border-blue-600 mb-4"></span>
            <span className="text-lg text-gray-500">Loading product details...</span>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  const hasSale =
    Number(details.salePrice) > 0 && Number(details.salePrice) < Number(details.price);

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogContent
        className="
          bg-white rounded-xl shadow-2xl
          grid grid-cols-1 md:grid-cols-2 gap-8 p-6
          max-w-[95vw] md:max-w-[85vw] lg:max-w-[70vw]
          max-h-[90vh] overflow-y-auto
          "
        style={{ overscrollBehavior: "contain" }}
      >
        <DialogTitle className="col-span-1 md:col-span-2 text-3xl font-extrabold tracking-tight text-gray-900 mb-6 text-center">
          {details.title}
        </DialogTitle>

        {/* Image Section */}
        <div className="relative rounded-lg border border-gray-300 shadow-md overflow-hidden bg-gray-100 flex items-center justify-center p-4 max-h-[400px]">
          <img
            src={imgSrc}
            alt={details.title}
            className="object-cover rounded-lg max-w-full max-h-[400px] transition-transform duration-300 hover:scale-105"
            onError={() => setImgSrc(fallbackImg)}
            loading="lazy"
            draggable={false}
          />
          {stock === 0 ? (
            <span className="absolute top-3 right-3 bg-red-700 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg select-none">
              OUT OF STOCK
            </span>
          ) : stock < 10 ? (
            <span className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg select-none">
              Only {stock} left
            </span>
          ) : null}
          {hasSale && (
            <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg select-none">
              SALE
            </span>
          )}
        </div>

        {/* Details Section */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-gray-700 text-md leading-relaxed mb-5 whitespace-pre-line min-h-[100px]">
              {details.description || "No description available."}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span
                className={`text-3xl font-bold ${
                  hasSale ? "line-through text-gray-400" : "text-green-700"
                }`}
              >
                Rs.{Number(details.price).toFixed(2)}
              </span>

              {hasSale && (
                <span className="text-3xl font-extrabold text-red-600 drop-shadow-md">
                  Rs.{Number(details.salePrice).toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mb-8">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className="w-6 h-6 fill-yellow-400 stroke-yellow-500"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">(4.5 rating)</span>
            </div>

            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => handleAddToCart(details._id || details.productId)}
              disabled={stock === 0}
              aria-disabled={stock === 0}
            >
              {stock === 0 ? "Out of Stock" : "Add to Cart"}
            </Button>
          </div>

          <Separator className="my-8" />

          {/* Reviews Section */}
          <div className="max-h-[280px] overflow-y-auto pr-2">
            <h2 className="text-2xl font-semibold mb-6 text-gray-900">Reviews</h2>
            <div className="space-y-6">
              {loadingReviews ? (
                <p className="text-gray-500 italic">Loading reviews...</p>
              ) : reviews.length === 0 ? (
                <p className="text-gray-500 italic">No reviews yet.</p>
              ) : (
                reviews.map((review) => (
                  <div className="flex gap-4" key={review._id}>
                    <Avatar className="w-12 h-12 border-2 border-gray-300 shadow-sm">
                      <AvatarFallback>{review.username?.[0] || "U"}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">{review.username}</h3>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "fill-yellow-400 stroke-yellow-500"
                                  : "stroke-gray-300"
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 italic">{review.comment}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Review form */}
            <form className="mt-6 flex flex-col gap-3" onSubmit={handleSubmitReview}>
              <label className="flex items-center gap-2">
                <span className="font-semibold text-gray-700">Your rating:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon
                      key={star}
                      className={`w-6 h-6 cursor-pointer ${
                        star <= selectedRating
                          ? "fill-yellow-400 stroke-yellow-500"
                          : "stroke-gray-300"
                      }`}
                      onClick={() => setSelectedRating(star)}
                      aria-label={`${star} star`}
                      role="button"
                    />
                  ))}
                </div>
              </label>
              <Input
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a review..."
                className="bg-gray-100 rounded-lg focus:ring-2 focus:ring-blue-500 flex-grow"
              />
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Submit
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailsDialog;
