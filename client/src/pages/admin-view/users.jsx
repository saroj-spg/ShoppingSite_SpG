import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllUsers, deleteUser, updateUser } from '../../store/admin/user-slice';
import { Eye, Trash2, Edit3 } from 'lucide-react';

const AdminUserManagement = () => {
  const dispatch = useDispatch();
  const { users = [], loading, error } = useSelector((state) => state.adminUser);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editUserData, setEditUserData] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewUserData, setViewUserData] = useState(null);

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      dispatch(deleteUser(userId));
    }
  };

  const openViewDialog = (user) => {
    setViewUserData(user);
    setIsViewOpen(true);
  };

  const closeViewDialog = () => {
    setIsViewOpen(false);
    setViewUserData(null);
  };

  const openEditDialog = (user) => {
    // IMPORTANT: make sure user._id exists
    setEditUserData({ ...user });
    setIsEditOpen(true);
  };

  const closeEditDialog = () => {
    setIsEditOpen(false);
    setEditUserData(null);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editUserData?._id) {
      console.error('Cannot update user: _id is undefined');
      return;
    }
    dispatch(updateUser(editUserData));
    closeEditDialog();
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">User Management</h2>

      {loading && <div className="text-center text-lg text-gray-500">Loading users...</div>}
      {error && <div className="text-center text-red-600 font-medium">{error}</div>}
      {!loading && !error && users.length === 0 && (
        <div className="text-center text-gray-600">No users found.</div>
      )}

      {!loading && !error && users.length > 0 && (
        <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">#</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Username</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Role</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user, idx) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">{idx + 1}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{user.username}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4 text-sm capitalize text-gray-800">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.role === 'admin'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {user.role || 'user'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm space-x-2">
                    <button
                      className="inline-flex items-center px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                      onClick={() => openViewDialog(user)}
                      aria-label={`View ${user.username}`}
                    >
                      <Eye className="w-4 h-4 mr-1" /> View
                    </button>

                    <button
                      className="inline-flex items-center px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                      onClick={() => openEditDialog(user)}
                      aria-label={`Edit ${user.username}`}
                    >
                      <Edit3 className="w-4 h-4 mr-1" /> Edit
                    </button>

                    <button
                      className="inline-flex items-center px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                      onClick={() => handleDelete(user._id)}
                      aria-label={`Delete ${user.username}`}
                    >
                      <Trash2 className="w-4 h-4 mr-1" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isViewOpen && viewUserData && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="viewUserTitle"
        >
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h3 id="viewUserTitle" className="text-xl font-semibold mb-4">
              User Details
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700">Username:</p>
                <p className="text-gray-900">{viewUserData.username}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Email:</p>
                <p className="text-gray-900">{viewUserData.email}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Role:</p>
                <p className="text-gray-900 capitalize">{viewUserData.role || 'user'}</p>
              </div>
            </div>
            <div className="flex justify-end pt-6">
              <button
                onClick={closeViewDialog}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditOpen && editUserData && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editUserTitle"
        >
          <div className="bg-white rounded-lg shadow-lg w-96 p-6">
            <h3 id="editUserTitle" className="text-xl font-semibold mb-4">
              Edit User
            </h3>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={editUserData.username || ''}
                  onChange={handleEditChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-indigo-200"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={editUserData.email || ''}
                  onChange={handleEditChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-indigo-200"
                  required
                />
              </div>
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                  Role
                </label>
                <select
                  id="role"
                  name="role"
                  value={editUserData.role || 'user'}
                  onChange={handleEditChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-indigo-200"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={closeEditDialog}
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUserManagement;
