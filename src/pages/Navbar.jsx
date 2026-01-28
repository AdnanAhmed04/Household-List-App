import React from 'react'
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const Navbar = () => {
  return (
<nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
                <div className="flex items-center gap-6 text-lg font-semibold">
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                    >
                        <FaHome /> Dashboard
                    </Link>
                </div>

                <div className="flex gap-4">
                    <Link
                        to="/login"
                        className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded-md hover:bg-blue-600 hover:text-white transition"
                    >
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 transition"
                    >
                        Signup
                    </Link>
                </div>
            </nav>  )
}

export default Navbar