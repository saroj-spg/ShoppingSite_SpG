import React from "react";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";

const AddressCard = ({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedAddressId
}) => {
  const isSelected = selectedAddressId === addressInfo._id;

  return (
    <Card
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
      className={`w-full max-w-sm mx-auto rounded-2xl shadow-sm 
        transition-all duration-300 cursor-pointer hover:shadow-lg hover:border-blue-500 hover:bg-blue-50 hover:scale-[1.01]
        ${isSelected ? "border-blue-600 bg-blue-50 scale-[1.015]" : "bg-white border border-gray-200"}`}
    >
      <CardContent className="p-4 text-sm text-gray-800 grid grid-cols-2 gap-3 relative">
        {isSelected && (
          <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
            Selected
          </div>
        )}

        <div className="col-span-2">
          <p className="text-base font-semibold text-blue-700 mb-2 border-b pb-1">
            Delivery Address
          </p>
        </div>

        <div>
          <p className="text-gray-600 text-xs">Address</p>
          <p className="font-medium">{addressInfo.address}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">City</p>
          <p className="font-medium">{addressInfo.city}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">State</p>
          <p className="font-medium">{addressInfo.state}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Country</p>
          <p className="font-medium">{addressInfo.country}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Zip Code</p>
          <p className="font-medium">{addressInfo.zipCode}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Phone</p>
          <p className="font-medium">{addressInfo.phoneNumber}</p>
        </div>
        <div className="col-span-2">
          <p className="text-gray-600 text-xs">Email</p>
          <p className="font-medium">{addressInfo.email}</p>
        </div>
        {addressInfo.notes && (
          <div className="col-span-2">
            <p className="text-gray-600 text-xs">Notes</p>
            <p className="font-medium">{addressInfo.notes}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between px-4 pb-4 mt-auto">
        <Button
          onClick={() => handleEditAddress(addressInfo)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transi
tion duration-300"
        >
          Edit
        </Button>
        <Button
          onClick={() => handleDeleteAddress(addressInfo)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition duration-300"
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
};    

export default AddressCard