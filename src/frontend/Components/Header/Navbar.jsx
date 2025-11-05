import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { RiMenuLine, RiCloseLine, RiMoonLine, RiSunLine, RiLoginBoxLine } from 'react-icons/ri';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        // You can add logic to toggle theme here
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'My Plants', path: '/my-plants' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50 top-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Nav Start - Logo */}
                    <div className="flex">
                        <NavLink to="/" className="text-2xl font-bold text-green-600 dark:text-green-400">
                            <span className="bg-gradient-to-r from-green-500 to-blue-600 bg-clip-text text-transparent">
                                KrishiNeer
                            </span>
                        </NavLink>
                    </div>

                    {/* Nav Center - Desktop Links */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    {/* Nav End - Login & Theme Toggle */}
                    <div className="hidden md:flex items-center space-x-4">
                        <button
                            onClick={toggleDarkMode}
                            className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 p-2 rounded-full transition duration-300"
                        >
                            {isDarkMode ? <RiSunLine size={20} /> : <RiMoonLine size={20} />}
                        </button>
                        <NavLink
                            to="/login"
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition duration-300"
                        >
                            <RiLoginBoxLine size={18} />
                            <span>Login</span>
                        </NavLink>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 p-2 rounded-md"
                        >
                            {isMenuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <div className="flex items-center space-x-4 px-3 py-2">
                            <button
                                onClick={toggleDarkMode}
                                className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 p-2 rounded-full transition duration-300"
                            >
                                {isDarkMode ? <RiSunLine size={20} /> : <RiMoonLine size={20} />}
                            </button>
                            <NavLink
                                to="/login"
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition duration-300"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <RiLoginBoxLine size={18} />
                                <span>Login</span>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;