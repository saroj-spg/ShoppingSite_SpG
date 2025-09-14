import Address from '../../models/Address.js';
import mongoose from 'mongoose';
const addAddress = async (req, res) => {
  try {
    const {
      userId,
      address,
      city,
      state,
      country,
      zipCode,
      phoneNumber,
      email,
      notes
    } = req.body;

    if (
      !userId || !address || !city || !state || !country ||
      !zipCode || !phoneNumber || !email
    ) {
      return res.status(400).json({ message: 'All required fields must be filled.' });
    }

    const newAddress = new Address({
      userId,
      address,
      city,
      state,
      country,
      zipCode,
      phoneNumber,
      email,
      notes
    });

    const savedAddress = await newAddress.save();

    res.status(201).json({
      success: true,
      message: 'Address added successfully',
      address: savedAddress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding address',
      error: error.message
    });
  }
};

const fetchAllAddress = async (req, res) => {
  try {
    const userId = req.params.userId;

    const addresses = await Address.find({ userId });

    res.status(200).json({
      success: true,
      addresses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching addresses',
      error: error.message
    });
  }
};

const editAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const { userId, address, city, state, country, zipCode, phoneNumber, email, notes } = req.body;

    const updatedAddress = await Address.findOneAndUpdate(
      { _id: addressId, userId },
      { address, city, state, country, zipCode, phoneNumber, email, notes },
      { new: true }
    );

    if (!updatedAddress) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Address updated successfully',
      address: updatedAddress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating address',
      error: error.message
    });
  }
};


const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const { userId } = req.query;

    if (!mongoose.Types.ObjectId.isValid(addressId)) {
      return res.status(400).json({ success: false, message: 'Invalid address ID' });
    }

    if (!userId) {
      return res.status(400).json({ success: false, message: 'User ID is required' });
    }

    const deletedAddress = await Address.findOneAndDelete({ _id: addressId, userId });

    if (!deletedAddress) {
      return res.status(404).json({
        success: false,
        message: 'Address not found or not authorized',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Address deleted successfully',
      deletedAddressId: addressId,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

export { addAddress, fetchAllAddress, editAddress, deleteAddress };
