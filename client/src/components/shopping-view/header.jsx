import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, fetchCartItems, clearCartOnServer } from "@/store/shop/cart-slice";

import logo from "../../assets/spglogo.png";
import { Menu, ShoppingCart, UserCog, LogOut as Logout, Search as SearchIcon } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";

import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "../ui/dropdown-menu";

import { shoppingViewHeaderMenuItems } from "@/config";
import { Avatar, AvatarFallback } from "@radix-ui/react-avatar";
import { logoutUser } from "@/store/auth-slice";
import UserCartWrapper from "./cart-wrapper";

// --- Search Bar Component ---
function HeaderSearchBar() {
  const [searchInput, setSearchInput] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim().length > 2) {
      navigate(`/shop/search?keyword=${encodeURIComponent(searchInput.trim())}`);
      setSearchInput("");
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 mr-4">
      <input
        type="text"
        value={searchInput}
        onChange={e => setSearchInput(e.target.value)}
        placeholder="Search products"
        className="px-3 py-1 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all text-gray-700"
        style={{ minWidth: 180 }}
      />
      <button
        type="submit"
        className="bg-pink-500 hover:bg-pink-600 rounded-full p-2 transition-all"
        aria-label="Search"
      >
        <SearchIcon className="h-5 w-5 text-white" />
      </button>
    </form>
  );
}

function MenuItems({ isAuthenticated }) {
  const navigate = useNavigate();
  const [openCategory, setOpenCategory] = useState(null);
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter out the "search" menu item and handle auth menu items
  const filteredMenuItems = shoppingViewHeaderMenuItems.filter((item) => {
    if (item.id === "search") return false;
    if (isAuthenticated && (item.id === "login" || item.id === "signup")) {
      return false;
    }
    return true;
  });

  // Find the index of the "contact" menu item to insert search bar after it
  const contactIndex = filteredMenuItems.findIndex(item => item.id === "contact");

  return (
    <nav className="flex flex-col lg:flex-row gap-6 lg:items-center">
      {filteredMenuItems.map((menuItem, idx) => (
        <React.Fragment key={menuItem.id}>
          <div className="relative">
            <label
              onClick={() => {
                if (menuItem.submenu?.length > 0) {
                  setOpenCategory(prev => (prev === menuItem.id ? null : menuItem.id));
                } else {
                  // Clear old filters and set new filters for category/search
                  sessionStorage.removeItem("filters");
                  const currentFilter =
                    !["home", "listing", "category", "contact", "about"].includes(menuItem.id)
                      ? { category: [menuItem.id] }
                      : null;
                  sessionStorage.setItem("filters", JSON.stringify({ filters: currentFilter }));

                  if (menuItem.id === "category" || menuItem.path.includes("listing")) {
                    setSearchParams({ category: menuItem.id });
                    navigate("/shop/listing");
                  } else {
                    navigate(menuItem.path);
                  }
                  setOpenCategory(null);
                }
              }}
              className="text-white text-lg font-semibold cursor-pointer select-none
                hover:bg-gradient-to-r from-purple-600 via-pink-500 to-red-500
                px-3 py-1 rounded-full transition-all duration-300"
            >
              {menuItem.label}
            </label>

            {menuItem.submenu?.length > 0 && openCategory === menuItem.id && (
              <div
                className="absolute left-0 top-full mt-2 bg-gradient-to-br from-purple-700 via-pink-600 to-red-600
                  rounded-lg shadow-lg min-w-[180px] z-50"
                onClick={e => e.stopPropagation()}
              >
                {menuItem.submenu.map(subItem => (
                  <div
                    key={subItem.id}
                    onClick={() => {
                      sessionStorage.removeItem("filters");
                      const currentFilter =
                        !["home", "listing", "category", "contact", "about"].includes(subItem.id)
                          ? { category: [subItem.id] }
                          : null;
                      sessionStorage.setItem("filters", JSON.stringify({ filters: currentFilter }));

                      if (subItem.id === "category" || subItem.path.includes("listing")) {
                        setSearchParams({ category: subItem.id });
                        navigate("/shop/listing");
                      } else {
                        navigate(subItem.path);
                      }
                      setOpenCategory(null);
                    }}
                    className="px-5 py-2 text-white hover:bg-white hover:text-purple-700 cursor-pointer whitespace-nowrap rounded transition-colors duration-200"
                  >
                    {subItem.label}
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Insert the search bar right after the contact menu item */}
          {idx === contactIndex && (
            <div className="flex items-center">
              <HeaderSearchBar />
            </div>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}

function HeaderRightContent() {
  const { user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.shopCart?.cartItems ?? []);
  const [openCartSheet, setOpenCartSheet] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Fetch cart items on user login and clear on logout
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchCartItems(user.id));
    } else {
      dispatch(clearCart());
    }
  }, [dispatch, user?.id]);

  // Clear cart on payment success page
  useEffect(() => {
    if (window.location.pathname.startsWith("/payment-success")) {
      dispatch(clearCart());
    }
  }, [dispatch]);

  const handleLogout = async () => {
    if (user?.id) {
      await dispatch(clearCartOnServer(user.id));
    }
    dispatch(clearCart());
    await dispatch(logoutUser());
    navigate("/shop/home");
  };

  return (
    <div className="flex items-center gap-6">
      <span className="hidden lg:block text-sm text-orange-200 font-semibold">
        Hello, <span className="font-semibold text-red-500">{user?.userName}</span>
      </span>

      <Sheet open={openCartSheet} onOpenChange={setOpenCartSheet}>
        <Button
          onClick={() => setOpenCartSheet(true)}
          variant="outline"
          size="icon"
          className="hover:bg-indigo-200 transition-all relative"
        >
          <ShoppingCart className="h-6 w-6 text-gray-200" />
          {cartItems.length > 0 && (
            <span
              className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 flex items-center justify-center
                bg-red-600 text-white text-xs font-bold rounded-full
                min-w-[18px] h-5 px-1 shadow-lg select-none pointer-events-none"
            >
              {cartItems.length > 99 ? "99+" : cartItems.length}
            </span>
          )}
        </Button>
        <UserCartWrapper setOpenCartSheet={setOpenCartSheet} cartItems={cartItems} />
      </Sheet>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="bg-indigo-600 rounded-full h-9 w-9 cursor-pointer hover:ring-2 hover:ring-indigo-300">
            <AvatarFallback className="text-white font-bold">
              {user?.userName?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          side="bottom"
          align="end"
          className="w-56 bg-white shadow-lg rounded-md border border-gray-200"
        >
          <DropdownMenuLabel className="text-gray-700">
            Signed in as <span className="font-medium">{user?.userName}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => navigate("/shop/account")}
            className="cursor-pointer text-gray-800 hover:bg-indigo-100 hover:text-indigo-600 transition-colors"
          >
            <UserCog className="mr-2 h-4 w-4" />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={handleLogout}
            className="cursor-pointer text-red-600 hover:bg-red-100 hover:text-red-700 transition-colors"
          >
            <Logout className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

const ShoppingHeader = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 shadow-lg border-indigo-700">
      <div className="flex h-20 items-center justify-between px-6 md:px-8">
        <Link to="/shop/home" className="flex items-center gap-2 text-white hover:text-indigo-200">
          <img src={logo} alt="Logo" className="h-20 w-20 transition-transform hover:scale-110" />
          <span className="text-2xl font-bold tracking-tight font-serif font-blue-500">
            Ecom<span className="text-red-500">merce</span>
          </span>
        </Link>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center">
          {/* The search bar is also placed after the contact menu item in MenuItems */}
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden hover:bg-gray-100 transition-all">
              <Menu className="h-6 w-6 text-white font-extrabold" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-full max-w-xs pt-10 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500"
          >
            <MenuItems isAuthenticated={isAuthenticated} />
            {isAuthenticated && <HeaderRightContent />}
          </SheetContent>
        </Sheet>

        <div className="hidden lg:block">
          <MenuItems isAuthenticated={isAuthenticated} />
        </div>

        {isAuthenticated && (
          <div className="hidden lg:block">
            <HeaderRightContent />
          </div>
        )}
      </div>
    </header>
  );
};

export default ShoppingHeader;
