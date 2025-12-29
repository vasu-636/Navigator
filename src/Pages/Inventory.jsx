import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "../Components/Navbar";

const STORAGE_KEY = "inventory";

const Inventory = () => {
  const [inventory, setInventory] = useState(() => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  });

  const [editItem, setEditItem] = useState(null);

  const save = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setInventory(data);
  };

  const handleDelete = (id) => {
    const updated = inventory.filter((item) => item.id !== id);
    save(updated);
    toast.success("Product deleted");
  };

  const handleUpdate = () => {
    const updated = inventory.map((item) =>
      item.id === editItem.id ? editItem : item
    );

    save(updated);
    setEditItem(null);
    toast.success("Product updated");
  };

  return (
    <div>
        <div>
            <Navbar/>
        </div>
        <div className="p-8">
      <Toaster position="top-right" />

      <h1 className="text-2xl font-bold mb-4">Inventory Management</h1>

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {inventory.map((item) => (
            <tr key={item.id} className="text-center">
              <td className="border p-2">{item.name}</td>
              <td className="border p-2">{item.category}</td>
              <td className="border p-2">₹{item.price}</td>
              <td className="border p-2">{item.quantity}</td>
              <td className="border p-2 space-x-2">
                <button
                  onClick={() => setEditItem(item)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {inventory.length === 0 && (
            <tr>
              <td colSpan="5" className="p-4 text-center text-gray-500">
                No products available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* ✅ Edit Modal */}
      {editItem && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="font-bold text-lg mb-4">Edit Product</h2>

            <input
              className="border p-2 w-full mb-3"
              value={editItem.name}
              onChange={(e) =>
                setEditItem({ ...editItem, name: e.target.value })
              }
            />

            <input
              className="border p-2 w-full mb-3"
              value={editItem.category}
              onChange={(e) =>
                setEditItem({ ...editItem, category: e.target.value })
              }
            />

            <input
              type="number"
              className="border p-2 w-full mb-3"
              value={editItem.price}
              onChange={(e) =>
                setEditItem({
                  ...editItem,
                  price: Number(e.target.value)
                })
              }
            />

            <input
              type="number"
              className="border p-2 w-full mb-4"
              value={editItem.quantity}
              onChange={(e) =>
                setEditItem({
                  ...editItem,
                  quantity: Number(e.target.value)
                })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditItem(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default Inventory;
