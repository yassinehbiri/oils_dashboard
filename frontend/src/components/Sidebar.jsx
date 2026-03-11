import { LayoutDashboard, Droplet, PlusCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user } = useAuth();

    const navItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Wells List', icon: Droplet, path: '/wells' },
    ];

    return (
        <div className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} transform fixed lg:static lg:translate-x-0 z-20 w-64 bg-primary text-white h-full transition-transform duration-300 ease-in-out flex flex-col`}>
            <div className="p-6 border-b border-gray-700 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white tracking-wider">OIL<span className="text-accent">TRACK</span></h1>
                <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-white">
                    X
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-2 px-4">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-secondary text-white shadow-lg'
                                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                    }`
                                }
                            >
                                <item.icon className="h-5 w-5" />
                                <span className="font-medium">{item.name}</span>
                            </NavLink>
                        </li>
                    ))}

                    {user?.role === 'admin' && (
                        <li className="mt-8 pt-4 border-t border-gray-700">
                            <NavLink
                                to="/wells/new"
                                className={({ isActive }) =>
                                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? 'bg-accent text-white shadow-lg'
                                        : 'text-accent hover:bg-yellow-600/20'
                                    }`
                                }
                            >
                                <PlusCircle className="h-5 w-5" />
                                <span className="font-medium">Add New Well</span>
                            </NavLink>
                        </li>
                    )}
                </ul>
            </nav>

            <div className="p-4 border-t border-gray-700">
                <div className="bg-gray-800 rounded-lg p-3">
                    <p className="text-xs text-gray-400">System Status</p>
                    <div className="flex items-center mt-2">
                        <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
                        <span className="text-sm font-medium">Operational</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
