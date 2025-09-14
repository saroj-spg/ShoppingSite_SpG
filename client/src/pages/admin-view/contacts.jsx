import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllContacts, deleteContact } from "../../store/admin/contact-slice";
import { Trash2 } from "lucide-react";

const AdminContactManagement = () => {
  const dispatch = useDispatch();

 
  const { messages = [], loading, error } = useSelector(
    (state) => state.adminContact || {}
  );

  useEffect(() => {
    dispatch(fetchAllContacts());
  }, [dispatch]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete the message from "${name}"?`)) {
      dispatch(deleteContact(id));
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">Contact Messages</h2>
      {loading ? (
        <div className="text-center text-lg text-gray-500">Loading messages...</div>
      ) : error ? (
        <div className="text-center text-red-600 font-medium">{error}</div>
      ) : messages.length === 0 ? (
        <div className="text-center text-gray-500">No contact messages found.</div>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Sn.</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Message</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {messages.map((contact, idx) => (
                <tr key={contact._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">{idx + 1}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{contact.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{contact.email}</td>
                  <td
                    className="px-6 py-4 text-sm text-gray-700 max-w-xl truncate"
                    title={contact.message}
                  >
                    {contact.message}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {contact.createdAt
                      ? new Date(contact.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      aria-label={`Delete message from ${contact.name}`}
                      className="inline-flex items-center px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                      onClick={() => handleDelete(contact._id, contact.name)}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminContactManagement;
