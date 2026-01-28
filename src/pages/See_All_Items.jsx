import React, { useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

const SeeAllItems = () => {
    const [items, setItems] = useState([
        { id: 1, name: "Apple", price: 2.5, quantity: 10 },
        { id: 2, name: "Milk", price: 1.5, quantity: 5 },
    ]);

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [editingId, setEditingId] = useState(null);

    const handleAddOrUpdateItem = () => {
        if (!name.trim()) return alert("Item name is required!");

        const newItem = {
            id: editingId || Date.now(),
            name,
            price: price ? parseFloat(price) : 0,
            quantity: quantity ? parseInt(quantity) : 0,
        };

        if (editingId) {
            setItems(items.map((item) => (item.id === editingId ? newItem : item)));
            setEditingId(null);
        } else {
            setItems([...items, newItem]);
        }

        setName("");
        setPrice("");
        setQuantity("");
    };

    const handleDelete = (id) => setItems(items.filter((item) => item.id !== id));

    const handleEdit = (item) => {
        setName(item.name);
        setPrice(item.price);
        setQuantity(item.quantity);
        setEditingId(item.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="  flex flex-col items-center min-h-screen  p-6 ">
            <h1 className="text-4xl font-bold mb-8 text-gray-800">Grocery List</h1>

            {/* Form Card */}
            <div className="w-full  bg-white p-6 w-full rounded-2xl shadow-md mb-8 flex flex-wrap gap-4 items-end transition-all">
                <div className="flex-1 min-w-[150px]">
                    <label className="block text-gray-700 mb-1 font-medium">Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Item Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>
                <div className="flex-1 min-w-[100px]">
                    <label className="block text-gray-700 mb-1 font-medium">Price</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="Price"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>
                <div className="flex-1 min-w-[100px]">
                    <label className="block text-gray-700 mb-1 font-medium">Quantity</label>
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="Qty"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>
                <div>
                    <button
                        onClick={handleAddOrUpdateItem}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 font-semibold transition"
                    >
                        <FaPlus /> {editingId ? "Update" : "Add"}
                    </button>
                </div>
            </div>

           {/* Table */}
<div className="w-full overflow-x-auto rounded-2xl border border-gray-300 shadow-sm">
    {items.length > 0 && (
        <div className="w-full p-4 text-right bg-gray-50 rounded-t-2xl">
            <p className="text-lg font-bold text-gray-800">
                Total Price: <span className="text-blue-500">${totalPrice.toFixed(2)}</span>
            </p>
        </div>
    )}
    <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-100">
            <tr>
                {["Name", "Price", "Quantity", "Actions"].map((h) => (
                    <th
                        key={h}
                        className="px-6 py-3 text-left text-gray-600 font-medium uppercase tracking-wider"
                    >
                        {h}
                    </th>
                ))}
            </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-gray-700">{item.name}</td>
                    <td className="px-6 py-4 text-gray-700">${item.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-gray-700">{item.quantity}</td>
                    <td className="px-6 py-4 flex gap-2">
                        <button
                            onClick={() => handleEdit(item)}
                            className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded transition"
                        >
                            <FaEdit />
                        </button>
                        <button
                            onClick={() => handleDelete(item.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                        >
                            <FaTrash />
                        </button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
</div>



        </div>
    );
};

export default SeeAllItems;
