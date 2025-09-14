import React, { useEffect } from "react";
import Banner1 from "../../assets/banner1.png";
import Banner2 from "../../assets/banner2.png";
import Banner3 from "../../assets/banner3.png";
import womenBaner from "../../assets/women_banner.jpg";
import kids1 from "../../assets/kids1.jpg";
import menFashion from "../../assets/menFashion.jpg";
import FashionMen from "../../assets/fashionMen.jpg";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloudLightning,
  ShirtIcon,
  UmbrellaIcon,
  WatchIcon,
  SmileIcon,
  BadgeCheckIcon,
  CheckIcon,
  PawPrintIcon,
  DumbbellIcon,
  StarIcon,
  ShirtIcon as JeansIcon,
  FootprintsIcon,
  ShoppingBagIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ShoppingProductTile from "@/components/shopping-view/product-tile";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import ShoppingFooter from "@/components/shopping-view/footer";

function ShoppingHome() {
  const dispatch = useDispatch();
  const slides = [FashionMen,menFashion, womenBaner, Banner1, Banner2, Banner3, kids1];
  const { productList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const [openDetailsDialog, setOpenDetailsDialog] = React.useState(false);
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const categorieswithIcons = [
    { id: "men", label: "Men", icon: ShirtIcon },
    { id: "women", label: "Women", icon: CloudLightning },
    { id: "kids", label: "Kids", icon: SmileIcon },
    { id: "accessories", label: "Accessories", icon: WatchIcon },
    { id: "footwear", label: "Footwear", icon: UmbrellaIcon },
  ];

  const brand = [
    { id: "adidas", label: "Adidas", icon: BadgeCheckIcon },
    { id: "nike", label: "Nike", icon: CheckIcon },
    { id: "puma", label: "Puma", icon: PawPrintIcon },
    { id: "denim", label: "Denim", icon: ShirtIcon },
    { id: "reebok", label: "Reebok", icon: DumbbellIcon },
    { id: "converse", label: "Converse", icon: StarIcon },
    { id: "levis", label: "Levis", icon: JeansIcon },
    { id: "vans", label: "Vans", icon: FootprintsIcon },
    { id: "zara", label: "Zara", icon: ShoppingBagIcon },
  ];

  const handleNavigateToListingPage = (getCurrentItem, section) => {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      [section]: [getCurrentItem.id],
    };
    sessionStorage.setItem(
      "filters",
      JSON.stringify({ filters: currentFilter, sort: "price-lowtohigh" })
    );
    navigate("/shop/listing");
  };

  function handleGetProductDetails(getCurrentProductId) {
  if (!user) {
    toast.error("Please login to view product details.");
    setTimeout(() => {
      navigate("/auth/login");
    }, 3500);
    return; 
  }
  dispatch(fetchProductDetails(getCurrentProductId));
  setOpenDetailsDialog(true);
}

function handleAddToCart(getCurrentProductId) {
  if (!user) {
    toast.error("Please login to add products to cart.");
    setTimeout(() => {
      navigate("/auth/login");
    }, 1500);
    return;
  }
  dispatch(
    addToCart({
      userId: user?.id,
      productId: getCurrentProductId,
      quantity: 1,
    })
  )
    .then((data) => {
      const res = data.payload;

      if (res?.success) {
        dispatch(fetchCartItems({ userId: user?.id }));
        toast.success(res.message || "Product added to cart successfully");
      } else if (res?.message?.toLowerCase().includes("already")) {
        toast.error(res.message);
      } else {
        toast.error(res?.message || "Failed to add product to cart");
      }
    })
    .catch(() => {
      toast.error("Failed to add product to cart");
    });
}

  useEffect(() => {
    if (productDetails !== null && productDetails.data) {
      setOpenDetailsDialog(true);
    }
  }, [productDetails]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({
        filterParams: {},
        sortParam: "price-lowtohigh",
      })
    );
  }, [dispatch]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="flex flex-col min-h-screen mt-0">
      <div className="relative w-full h-[700px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute left-0 top-0 inset-0 transition-opacity duration-500 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
            style={{ pointerEvents: index === currentSlide ? "auto" : "none" }}
          >
            <img
              src={slide}
              alt={`Slide ${index + 1}`}
              className="object-cover w-full h-full"
            />
          </div>
        ))}

        <Button
          onClick={handlePrevSlide}
          className="absolute top-1/2 left-6 -translate-y-1/2 bg-blue-400 text-white font-extrabold p-3 rounded-full hover:bg-blue-700 transition-colors shadow z-20"
          aria-label="Previous Slide"
        >
          <ChevronLeftIcon className="w-6 h-6" />
        </Button>

        <Button
          onClick={handleNextSlide}
          className="absolute top-1/2 right-6 -translate-y-1/2 bg-blue-400 text-white font-extrabold p-3 rounded-full hover:bg-blue-700 transition-colors shadow z-20"
          aria-label="Next Slide"
        >
          <ChevronRightIcon className="w-6 h-6" />
        </Button>
      </div>

      <section>
        <div>
          <h1 className="text-4xl font-bold text-center my-8">
            Welcome to Our Shopping Site
          </h1>
          <p className="text-lg text-center text-gray-600 mb-8">
            Discover the best products at unbeatable prices. Shop now and enjoy
            exclusive deals!
          </p>
          <div className="flex justify-center">
            <Button className="bg-blue-800 text-white font-extrabold px-6 py-3 hover:bg-blue-700 transition-colors">
              Shop Now
            </Button>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-center my-8">
            Featured Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 px-4">
            {categorieswithIcons.map((CategoryItem) => (
              <Card
                onClick={() =>
                  handleNavigateToListingPage(CategoryItem, "category")
                }
                key={CategoryItem.id}
                className="flex flex-col items-center p-4 bg-white cursor-pointer rounded-lg shadow hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col items-center">
                  <CategoryItem.icon className="w-12 h-12 text-black-400 mb-2" />
                  <h3 className="text-lg font-semibold text-gray-800">
                    {CategoryItem.label}
                  </h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center my-8">Featured Brands</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 px-4">
          {brand.map((BrandItem) => (
            <Card
              onClick={() => handleNavigateToListingPage(BrandItem, "brand")}
              key={BrandItem.id}
              className="flex flex-col items-center p-4 bg-white cursor-pointer rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col items-center">
                <BrandItem.icon className="w-12 h-12 text-black-400 mb-2" />
                <h3 className="text-lg font-semibold text-gray-800">
                  {BrandItem.label}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-3xl font-bold text-center my-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
          {productList.slice(0, 8).map((product) => (
            <ShoppingProductTile
              key={product._id}
              product={product}
              handleGetProductDetails={handleGetProductDetails}
              handleAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <ProductDetailsDialog
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
   

    
  );
}

export default ShoppingHome;
