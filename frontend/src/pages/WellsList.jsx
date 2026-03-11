import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import api from '../services/api';
import useAuth from '../hooks/useAuth';
import Button from '../components/Button';
import toast from 'react-hot-toast';

const WellList = () => {
    const [wells, setWells] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterType, setFilterType] = useState('all');

    const { user } = useAuth();

    useEffect(() => {
        fetchWells();
    }, []);

    const fetchWells = async () => {
        try {
            const { data } = await api.get('/wells');
            setWells(data);
        } catch (error) {
            toast.error('Failed to fetch wells');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this well?')) {
            try {
                await api.delete(`/wells/${id}`);
                setWells(wells.filter(w => w._id !== id));
                toast.success('Well deleted successfully');
            } catch (error) {
                toast.error('Failed to delete well');
            }
        }
    };

    const filteredWells = wells.filter(well => {
        const matchesSearch = well.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || well.status === filterStatus;
        const matchesType = filterType === 'all' || well.type === filterType;
        return matchesSearch && matchesStatus && matchesType;
    });

    if (loading) return <div className="p-8">Loading wells...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-primary">Wells Management</h1>
                {user?.role === 'admin' && (
                    <Link to="/wells/new">
                        <Button className="flex items-center gap-2">
                            <Plus className="h-4 w-4" /> Add Well
                        </Button>
                    </Link>
                )}
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search wells..."
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex gap-4">
                    <div className="relative">
                        <Filter className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <select
                            className="pl-10 pr-8 py-2 border rounded-lg appearance-none focus:ring-2 focus:ring-secondary"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="all">All Status</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="maintenance">Maintenance</option>
                        </select>
                    </div>

                    <select
                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="all">All Types</option>
                        <option value="production">Production</option>
                        <option value="exploration">Exploration</option>
                        <option value="injection">Injection</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Depth (m)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredWells.map((well) => (
                                <tr key={well._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{well.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${well.status === 'active' ? 'bg-green-100 text-green-800' :
                                                well.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-red-100 text-red-800'}`}>
                                            {well.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500 capitalize">{well.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{well.depth}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                        <Link to={`/wells/${well._id}`} className="text-blue-600 hover:text-blue-900">
                                            <Eye className="h-5 w-5 inline" />
                                        </Link>
                                        {user?.role === 'admin' && (
                                            <>
                                                <Link to={`/wells/${well._id}/edit`} className="text-yellow-600 hover:text-yellow-900">
                                                    <Edit className="h-5 w-5 inline" />
                                                </Link>
                                                <button onClick={() => handleDelete(well._id)} className="text-red-600 hover:text-red-900">
                                                    <Trash2 className="h-5 w-5 inline" />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredWells.length === 0 && (
                    <div className="p-8 text-center text-gray-500">
                        No wells found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default WellList;
