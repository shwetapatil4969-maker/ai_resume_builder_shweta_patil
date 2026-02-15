import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center">
                            <span className="text-xl font-serif font-bold text-gray-900 tracking-tight">
                                AI Resume Builder
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center space-x-8">
                        <Link
                            to="/builder"
                            className={`text-sm font-medium transition-colors duration-200 ${isActive('/builder') ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            Builder
                        </Link>
                        <Link
                            to="/preview"
                            className={`text-sm font-medium transition-colors duration-200 ${isActive('/preview') ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            Preview
                        </Link>
                        <Link
                            to="/rb/proof"
                            className={`text-sm font-medium transition-colors duration-200 ${isActive('/rb/proof') ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            Proof
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
