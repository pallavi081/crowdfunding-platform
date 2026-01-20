import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-secondary shadow-lg border-b border-gray-700 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <Link to="/" className="text-xl font-bold text-accent hover:text-accent-hover transition-colors no-underline">
                            CrowdFund
                        </Link>
                    </div>

                    <div className="hidden sm:flex sm:items-center sm:space-x-8 desktop-menu">
                        <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors no-underline">
                            Home
                        </Link>
                        <Link to="/create-project" className="bg-accent text-white hover:bg-accent-hover px-4 py-2 rounded-md text-sm font-medium transition-colors no-underline">
                            Start a Project
                        </Link>
                        <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors no-underline">
                            Login
                        </Link>
                    </div>

                    <div className="flex items-center sm:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="sm:hidden bg-secondary border-b border-gray-700 absolute w-full left-0 top-16 z-40 shadow-xl">
                    <div className="flex flex-col">
                        <Link
                            to="/"
                            onClick={() => setIsOpen(false)}
                            className="block px-6 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 border-b border-gray-700 transition-colors"
                        >
                            Home
                        </Link>
                        <Link
                            to="/create-project"
                            onClick={() => setIsOpen(false)}
                            className="block px-6 py-4 text-base font-medium text-accent hover:text-accent-hover hover:bg-gray-800 border-b border-gray-700 transition-colors"
                        >
                            Start a Project
                        </Link>
                        <Link
                            to="/login"
                            onClick={() => setIsOpen(false)}
                            className="block px-6 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
