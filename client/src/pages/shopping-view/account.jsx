import React, { useState, useEffect } from "react";
import accImg from "../../assets/account.png";
import { Tabs, TabsList, TabsTrigger } from "@radix-ui/react-tabs";

import Address from "@/components/shopping-view/address";
import ShoppingOrders from "@/components/shopping-view/orders";

const TAB_STORAGE_KEY = "shoppingAccountActiveTab";

const ShoppingAccount = () => {
  const [activeTab, setActiveTab] = useState("orders");

  useEffect(() => {
    const savedTab = localStorage.getItem(TAB_STORAGE_KEY);
    if (savedTab === "orders" || savedTab === "addresses") {
      setActiveTab(savedTab);
    }
  }, []);

  const handleTabChange = (val) => {
    setActiveTab(val);
    localStorage.setItem(TAB_STORAGE_KEY, val);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative h-[300px] w-full bg-white shadow-md overflow-hidden">
        <img
          src={accImg}
          className="w-full h-full object-cover object-center"
          alt="Account"
        />
      </div>

      <div className="w-full flex justify-center mt-6 px-4">
        <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-6">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="flex justify-center space-x-4 bg-gray-100 p-2 rounded-lg mb-6">
              <TabsTrigger
                value="orders"
                className="px-6 py-2 text-sm font-medium text-gray-700 bg-white rounded-md shadow hover:bg-gray-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white transition"
              >
                Orders
              </TabsTrigger>
              <TabsTrigger
                value="addresses"
                className="px-6 py-2 text-sm font-medium text-gray-700 bg-white rounded-md shadow hover:bg-gray-200 data-[state=active]:bg-blue-600 data-[state=active]:text-white transition"
              >
                Addresses
              </TabsTrigger>
            </TabsList>

            {activeTab === "orders" && (
              <div className="p-2 sm:p-4">
             <ShoppingOrders/>
              </div>
            )}
            {activeTab === "addresses" && (
              <div className="p-2 sm:p-4">
                <Address />
              </div>
            )}
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ShoppingAccount;
