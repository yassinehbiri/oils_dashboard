import { Menu, User as UserIcon, LogOut } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();

    return (
        <header className="bg-white shadow-sm z-10">
            <div className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center">
                    <button onClick={toggleSidebar} className="text-gray-500 focus:outline-none lg:hidden">
                        <Menu className="h-6 w-6" />
                    </button>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="bg-secondary/10 p-2 rounded-full">
                            <UserIcon className="h-5 w-5 text-secondary" />
                        </div>
                        <div className="hidden md:block">
                            <p className="text-sm font-medium text-gray-700">{user?.email}</p>
                            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="p-2 text-gray-500 hover:text-danger hover:bg-red-50 rounded-full transition-colors"
                        title="Logout"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
