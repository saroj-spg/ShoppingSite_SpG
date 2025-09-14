import ShoppingProductTile from "@/components/shopping-view/product-tile";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@radix-ui/react-dropdown-menu";
import { ArrowUpDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sortOptions } from "@/config";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllFilteredProducts,
  fetchProductDetails,
} from "@/store/shop/products-slice";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { useSearchParams } from "react-router-dom";
import ProductFilter from "@/components/shopping-view/filter";
import ProductDetailsDialog from "@/components/shopping-view/product-details";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function createSearchParamsHelper(filterParams, sortParam) {
  const queryParams = [];
  if (!filterParams || typeof filterParams !== "object") return "";
  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      queryParams.push(`${key}=${encodeURIComponent(value.join(","))}`);
    }
  }
  if (sortParam) {
    queryParams.push(`sort=${encodeURIComponent(sortParam)}`);
  }
  return queryParams.join("&");
}

function ShoppingListing() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { productList, productDetails, isLoading, error } = useSelector(
    (state) => state.shopProducts
  );
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.shopCart.cartItems);
  const categorySearchParam = searchParams.get("category");

  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState("price-lowtohigh");
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);

  const handleSort = (value) => setSort(value);

  const handleFilter = (sectionId, option) => {
    const updatedFilters = { ...filters };
    if (!updatedFilters[sectionId]) updatedFilters[sectionId] = [];

    const index = updatedFilters[sectionId].indexOf(option);
    if (index === -1) {
      updatedFilters[sectionId].push(option);
    } else {
      updatedFilters[sectionId].splice(index, 1);
    }

    setFilters(updatedFilters);
    sessionStorage.setItem(
      "filters",
      JSON.stringify({ filters: updatedFilters, sort })
    );
  };

  const handleGetProductDetails = (productId) => {
    dispatch(fetchProductDetails(productId));
    setOpenDetailsDialog(true);
  };

  const handleAddToCart = (productId, totalStock) => {
    const items = cartItems?.items || [];
    const existingItem = items.find((item) => item.productId === productId);

    if (existingItem && existingItem.quantity + 1 > totalStock) {
      toast.error(`Only ${existingItem.quantity} quantity can be added to this product`);
      return;
    }

    dispatch(addToCart({ userId: user?.id, productId, quantity: 1 }))
      .then((data) => {
        if (data?.payload?.success) {
          dispatch(fetchCartItems({ userId: user?.id }));
          toast.success(data.payload.message || "Product added to cart successfully");
        } else {
          toast.error(data.payload.message || "Failed to add product to cart");
        }
      })
      .catch(() => toast.error("Failed to add product to cart"));
  };

  useEffect(() => {
    let restoredFilters = {};
    let restoredSort = "price-lowtohigh";
    const sessionFilters = sessionStorage.getItem("filters");
    if (sessionFilters) {
      try {
        const parsed = JSON.parse(sessionFilters);
        restoredFilters = parsed.filters || {};
        restoredSort = parsed.sort || "price-lowtohigh";
        setFilters(restoredFilters);
        setSort(restoredSort);
      } catch {
        setFilters({});
        setSort("price-lowtohigh");
      }
    } else {
      setFilters({});
      setSort("price-lowtohigh");
    }

    dispatch(fetchAllFilteredProducts({ sortParams: restoredSort, filterParams: restoredFilters }));
  }, [dispatch, categorySearchParam]);

  useEffect(() => {
    const queryString = createSearchParamsHelper(filters, sort);
    setSearchParams(queryString);
    dispatch(fetchAllFilteredProducts({ sortParams: sort, filterParams: filters }));
  }, [filters, sort, setSearchParams, dispatch]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 p-4 md:p-6">
      <ProductFilter filters={filters} handleFilter={handleFilter} />

      <div className="bg-background w-full rounded-lg shadow-sm border">
        <div className="p-4 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <h2 className="text-lg font-extrabold text-gray-800 dark:text-blue-400">
            All Products
          </h2>

          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">
              {isLoading ? "Loading..." : `${productList.length} products`}
            </span>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span>
                    {sortOptions.find((opt) => opt.id === sort)?.label || "Sort By"}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-44 mt-2 rounded-md shadow-md bg-white z-50"
              >
                <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      key={sortItem.id}
                      value={sortItem.id}
                      className="cursor-pointer hover:bg-gray-100 px-2 py-1.5 text-sm"
                    >
                      {sortItem.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
          {isLoading ? (
            <p className="col-span-full text-center text-muted-foreground">
              Loading products...
            </p>
          ) : error ? (
            <p className="col-span-full text-center text-red-500">{error}</p>
          ) : productList.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground">
              No products found
            </p>
          ) : (
            productList.map((product) => (
              <ShoppingProductTile
                key={product._id}
                product={product}
                handleGetProductDetails={handleGetProductDetails}
                handleAddToCart={handleAddToCart}
              />
            ))
          )}
        </div>

        <ProductDetailsDialog
          open={openDetailsDialog}
          setOpen={setOpenDetailsDialog}
          productDetails={productDetails}
        />
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default ShoppingListing;
