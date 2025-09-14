import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./sidebar";
import AdminHeader from "./header";

function AdminLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800">
      {/* Admin Sidebar */}
      <AdminSidebar open={openSidebar} setOpen={setOpenSidebar} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col shadow-inner">
        <AdminHeader setOpen={setOpenSidebar} />

        <main className="flex-1 bg-white/90 backdrop-blur-md rounded-t-xl m-4 p-4 md:p-6 shadow-md overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
