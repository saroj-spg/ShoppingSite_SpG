import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import {
  addNewAddress,
  fetchAllAddresses,
  deleteAddress,
  editAddress
} from '@/store/shop/address-slice'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import CommonForm from '../common/form'
import { addressFormControls } from '../../config'
import AddressCard from './address-card'

const initialForm = {
  address: '',
  city: '',
  state: '',
  country: '',
  zipCode: '',
  phoneNumber: '',
  email: '',
  notes: ''
}

const Address = ({setCurrentSelectedAddress}) => {
  const [formData, setFormData] = useState(initialForm)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch()
  const user = useSelector(state => state.auth?.user)
  const addresses = useSelector(state => state.shopAddress?.addresses) || []
  const userId = user?._id || user?.id

  useEffect(() => {
    if (userId) dispatch(fetchAllAddresses(userId))
  }, [dispatch, userId])

  const isFormValid = () => {
    const { notes, ...required } = formData
    return Object.values(required).every(val => val?.toString().trim())
  }

  const resetForm = () => {
    setFormData(initialForm)
    setEditId(null)
  }

  const handleAddAddress = async (e) => {
    e.preventDefault()

    if (addresses.length >= 3) {
      toast.error('You can only add up to 3 addresses');
      return;
    }

    if (!userId || !isFormValid()) {
      toast.error('Please fill all required fields')
      return
    }

    setLoading(true)
    try {
      const res = await dispatch(addNewAddress({ ...formData, userId }));
      if (res.meta.requestStatus === 'fulfilled' && res.payload?.success) {
        toast.success(res.payload.message || 'Address added successfully');
        resetForm();
        dispatch(fetchAllAddresses(userId));
      } else {
        toast.error(res.payload?.message || 'Failed to add address');
      }
    } catch {
      toast.error('Error adding address');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAddress = async e => {
    e.preventDefault()
    if (!userId || !isFormValid()) {
      toast.error('Please fill all required fields')
      return
    }

    setLoading(true)
    try {
      const res = await dispatch(editAddress({ userId, addressId: editId, ...formData }))
      if (res.payload?.success) {
        toast.success('Address updated successfully')
        resetForm()
        dispatch(fetchAllAddresses(userId))
      } else {
        toast.error(res.payload?.message || 'Failed to update address')
      }
    } catch {
      toast.error('Error updating address')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async addr => {
    if (!window.confirm('Delete this address?')) return

    setLoading(true)
    try {
      const res = await dispatch(deleteAddress({ userId, addressId: addr._id }))
      if (res.payload?.success) {
        toast.success('Address deleted')
        dispatch(fetchAllAddresses(userId))
      } else {
        toast.error(res.payload?.message || 'Failed to delete')
      }
    } catch {
      toast.error('Error deleting address')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = addr => {
    setEditId(addr._id)
    setFormData({ ...addr })
  }

  return (
    <Card className="w-full">
      <div className="mb-5 p-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {addresses.length ? (
          addresses.map(addr => (
            <AddressCard
              key={addr._id}
              addressInfo={addr}
              handleDeleteAddress={handleDelete}
              handleEditAddress={handleEdit}
              setCurrentSelectedAddress={setCurrentSelectedAddress}
            />
          ))
        ) : (
          <p>No addresses found.</p>
        )}
      </div>

      <CardHeader>
        <CardTitle>{editId ? 'Edit Address' : 'Add New Address'}</CardTitle>
        {editId && (
          <button
            className="ml-2 px-4 py-2 bg-gray-300 rounded"
            onClick={resetForm}
            disabled={loading}
          >
            Cancel
          </button>
        )}
      </CardHeader>

      <CardContent>
        <CommonForm
          formControls={addressFormControls}
          formData={formData}
          setFormData={setFormData}
          buttonText={editId ? 'Update Address' : 'Add Address'}
          onSubmit={editId ? handleUpdateAddress : handleAddAddress}
          isBtnDisabled={!isFormValid() || loading}
        />
      </CardContent>
    </Card>
  )
}

export default Address
