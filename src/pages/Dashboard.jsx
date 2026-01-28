import React, { useState } from "react";
import { FaPlus, FaTrash, FaEdit, FaUsers, FaHouseUser } from "react-icons/fa";
import Navbar from "./Navbar";
import { FaClipboardList } from "react-icons/fa";
import { Link } from "react-router-dom";


const Dashboard = () => {
  const [search, setSearch] = useState("");

  const households = [
    { id: 1, name: "Smith Family", members: 4, address: "123 Main St" },
    { id: 2, name: "Johnson Family", members: 3, address: "456 Oak Ave" },
    { id: 3, name: "Williams Family", members: 5, address: "789 Pine Rd" },
    { id: 4, name: "Brown Family", members: 2, address: "321 Maple St" },
  ];

  const filteredHouseholds = households.filter(
    (h) =>
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.address.toLowerCase().includes(search.toLowerCase())
  );

  // Static values but dynamic variables
  const totalHouseholdsValue = "Rs. 18,450";
  const activeProductsValue = 15;
  const wishlistValue = "5 Items";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar />

      <main className="p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <div className="flex gap-2">
            <Link to="/see-all-items">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow transition">
              <FaPlus /> See All Items
            </button>
            </Link>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow transition">
              <FaPlus /> Add New Household
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Total Households</p>
              <h2 className="text-3xl font-bold mt-2">{totalHouseholdsValue}</h2>
            </div>
            <FaHouseUser className="text-3xl text-blue-600" />
          </div>

          <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Active Products</p>
              <h2 className="text-3xl font-bold mt-2">{activeProductsValue}</h2>
            </div>
            <FaUsers className="text-3xl text-blue-600" />
          </div>

          <div className="bg-white p-6 rounded-xl shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Wishlist</p>
              <h2 className="text-3xl font-bold mt-2">{wishlistValue}</h2>
            </div>
            <FaClipboardList className="text-3xl text-yellow-400" />
          </div>
        </div>

        {/* Household Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredHouseholds.map((house) => (
            <div
              key={house.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{house.name}</h3>
                  <p className="text-sm text-gray-500">{house.address}</p>
                </div>
                <span className="text-xs font-medium bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                  ID #{house.id}
                </span>
              </div>

              <div className="mb-5">
                <p className="text-sm text-gray-500">Members</p>
                <p className="text-2xl font-bold">{house.members}</p>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg">
                  <FaEdit /> See Details
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg">
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
