import React from 'react';
import { Link } from 'react-router-dom';
import { 
    RiMailLine, 
    RiPhoneLine, 
    RiMapPinLine, 
    RiFacebookFill, 
    RiTwitterFill, 
    RiInstagramFill, 
    RiLinkedinFill,
    RiYoutubeFill,
    RiArrowUpLine
} from 'react-icons/ri';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'My Plants', path: '/my-plants' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Contact', path: '/contact' },
    ];

    const services = [
        { name: 'Plant Care Guide', path: '/services/plant-care' },
        { name: 'Weather Updates', path: '/services/weather' },
        { name: 'Crop Planning', path: '/services/crop-planning' },
        { name: 'Expert Consultation', path: '/services/consultation' },
    ];

    const resources = [
        { name: 'Knowledge Base', path: '/resources/knowledge' },
        { name: 'Video Tutorials', path: '/resources/tutorials' },
        { name: 'Community Forum', path: '/resources/forum' },
        { name: 'Download App', path: '/resources/app' },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-gray-900 dark:bg-gray-950 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div>
                            <Link to="/" className="text-2xl font-bold">
                                <span className="bg-linear-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                                    KrishiNeer
                                </span>
                            </Link>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Your trusted companion for smart agriculture. We provide innovative solutions 
                            to help farmers and gardeners achieve better yields through technology and expertise.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-300">
                                <RiFacebookFill size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-300">
                                <RiTwitterFill size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-300">
                                <RiInstagramFill size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-300">
                                <RiLinkedinFill size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-green-400 transition duration-300">
                                <RiYoutubeFill size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link 
                                        to={link.path}
                                        className="text-gray-300 hover:text-green-400 transition duration-300 text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white">Blogs</h3>
                        <ul className="space-y-2">
                            {services.map((service) => (
                                <li key={service.name}>
                                    <Link 
                                        to={service.path}
                                        className="text-gray-300 hover:text-green-400 transition duration-300 text-sm"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Resources */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white">Get in Touch</h3>
                        <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                                <RiMailLine className="text-green-400 mt-1 shrink-0" size={16} />
                                <div>
                                    <p className="text-gray-300 text-sm">info@krishineer.com</p>
                                    <p className="text-gray-300 text-sm">support@krishineer.com</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <RiPhoneLine className="text-green-400 mt-1 shrink-0" size={16} />
                                <div>
                                    <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
                                    <p className="text-gray-300 text-sm">+1 (555) 987-6543</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <RiMapPinLine className="text-green-400 mt-1 shrink-0" size={16} />
                                <p className="text-gray-300 text-sm">
                                    123 Agriculture Street<br />
                                    Green Valley, CA 12345
                                </p>
                            </div>
                        </div>
                        
                        {/* Newsletter Signup */}
                        <div className="mt-6">
                            <h4 className="text-sm font-semibold text-white mb-2">Stay Updated</h4>
                            <div className="flex">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email"
                                    className="flex-1 px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-l-md text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
                                />
                                <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm rounded-r-md transition duration-300">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Resources Section */}
                <div className="mt-8 border-t border-gray-800 pt-8">
                    <div className="flex flex-wrap justify-center gap-6">
                        {resources.map((resource) => (
                            <Link 
                                key={resource.name}
                                to={resource.path}
                                className="text-gray-400 hover:text-green-400 transition duration-300 text-sm"
                            >
                                {resource.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
                        <div className="text-gray-400 text-sm">
                            © {new Date().getFullYear()} KrishiNeer. All rights reserved.
                        </div>
                        <div className="flex items-center space-x-6">
                            <Link to="/privacy" className="text-gray-400 hover:text-green-400 transition duration-300 text-sm">
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className="text-gray-400 hover:text-green-400 transition duration-300 text-sm">
                                Terms of Service
                            </Link>
                            <Link to="/cookies" className="text-gray-400 hover:text-green-400 transition duration-300 text-sm">
                                Cookie Policy
                            </Link>
                            <button 
                                onClick={scrollToTop}
                                className="text-gray-400 hover:text-green-400 transition duration-300 p-1 rounded-full hover:bg-gray-800"
                                aria-label="Scroll to top"
                            >
                                <RiArrowUpLine size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;