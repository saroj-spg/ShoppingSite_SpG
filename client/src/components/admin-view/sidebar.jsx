import React, { Fragment } from "react";
import { ChartArea, ContactIcon, UserCheck } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { BadgeCheck, LayoutDashboard, ShoppingBasket } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";

const adminSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    url: "/admin/dashboard",
    icons: <LayoutDashboard size={22} />,
  },
  {
    id: "products",
    label: "Products",
    url: "/admin/products",
    icons: <ShoppingBasket size={22} />,
  },
  {
    id: "orders",
    label: "Orders",
    url: "/admin/orders",
    icons: <BadgeCheck size={22} />,
  },
  {
    id: "users",
    label: "Users",
    url: "/admin/users",
    icons: <UserCheck size={22} />,
  },
  {
    id: "contacts",
    label: "Contacts",
    url: "/admin/contacts",
    icons: <ContactIcon size={22} />,
  },
];

function MenuItems({ setOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="mt-8 flex-col flex gap-2">
      {adminSidebarMenuItems.map((menuItem) => {
        const isActive = location.pathname === menuItem.url;
        return (
          <div
            key={menuItem.id}
            onClick={() => {
              navigate(menuItem.url);
              setOpen && setOpen(false);
            }}
            className={`flex text-lg items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all duration-200
              ${isActive
                ? "bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg"
                : "text-muted-foreground hover:text-blue-700 hover:bg-blue-100 hover:shadow"
              }`}
            style={{
              fontWeight: isActive ? 700 : 500,
              letterSpacing: "0.02em",
            }}
          >
            <span className="flex items-center justify-center">{menuItem.icons}</span>
            <span>{menuItem.label}</span>
          </div>
        );
      })}
    </nav>
  );
}

const AdminSidebar = ({ open, setOpen }) => {
  const navigate = useNavigate();

  return (
    <Fragment>
   
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 bg-gradient-to-b from-blue-50 to-white shadow-xl">
          <div className="flex flex-col h-full">
            <SheetHeader className="border-b pb-4">
              <SheetTitle>
                <div className="flex items-center gap-3">
                  <ChartArea size={32} className="text-blue-700" />
                  <span className="text-2xl font-extrabold text-blue-700 tracking-wide">Admin Panel</span>
                </div>
              </SheetTitle>
            </SheetHeader>
            <MenuItems setOpen={setOpen} />
            <div className="mt-auto text-xs text-center text-gray-400 pb-2 pt-8">
              &copy; {new Date().getFullYear()} Project Admin
            </div>
          </div>
        </SheetContent>
      </Sheet>

 
      <aside className="hidden w-72 flex-col border-r bg-gradient-to-b from-blue-50 to-white p-6 lg:flex shadow-lg">
        <div
          onClick={() => navigate("/admin/dashboard")}
          className="flex cursor-pointer items-center gap-3 mb-8"
        >
          <ChartArea size={32} className="text-blue-700" />
          <h1 className="text-2xl font-extrabold text-blue-700 tracking-wide">Admin Panel</h1>
        </div>
        <MenuItems />
        <div className="mt-auto text-xs text-center text-gray-400 pt-8">
          &copy; {new Date().getFullYear()} SPG Admin
        </div>
      </aside>
    </Fragment>
  );
};

export default AdminSidebar;