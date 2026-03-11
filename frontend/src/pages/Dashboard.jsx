import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Droplet, Activity, ArrowUp, AlertTriangle, Layers } from 'lucide-react';
import api from '../services/api';
import Card from '../components/Card';
import L from 'leaflet';

// Fix Leaflet marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalWells: 0,
        activeWells: 0,
        totalProduction: 0,
        avgDepth: 0
    });
    const [wells, setWells] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, wellsRes] = await Promise.all([
                    api.get('/wells/stats'),
                    api.get('/wells') // Using full list for now, ideally limit to 5
                ]);
                setStats(statsRes.data);
                setWells(wellsRes.data);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Mock chart data
    const chartData = [
        { name: 'Mon', prod: 4000 },
        { name: 'Tue', prod: 3000 },
        { name: 'Wed', prod: 2000 },
        { name: 'Thu', prod: 2780 },
        { name: 'Fri', prod: 1890 },
        { name: 'Sat', prod: 2390 },
        { name: 'Sun', prod: 3490 },
    ];

    if (loading) return <div className="p-8">Loading dashboard...</div>;

    const recentWells = wells.slice(0, 5);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-primary">Dashboard Overview</h1>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card
                    title="Total Wells"
                    value={stats.totalWells}
                    icon={Droplet}
                    color="primary"
                />
                <Card
                    title="Active Wells"
                    value={stats.activeWells}
                    icon={Activity}
                    color="success"
                    trend="up"
                    trendValue="+2.5%"
                />
                <Card
                    title="Daily Production"
                    value={`${stats.totalProduction} bbl`}
                    icon={Layers}
                    color="warning"
                />
                <Card
                    title="Avg Depth"
                    value={`${stats.avgDepth} m`}
                    icon={ArrowUp}
                    color="danger"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Production Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Weekly Production</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1E40AF" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#1E40AF" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="prod" stroke="#1E40AF" fillOpacity={1} fill="url(#colorProd)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Map */}
                <div className="bg-white p-6 rounded-xl shadow-sm z-0">
                    <h3 className="text-lg font-semibold mb-4">Well Locations</h3>
                    <div className="h-80 rounded-lg overflow-hidden">
                        <MapContainer center={[35.8, 9.5]} zoom={7} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            {wells.map(well => (
                                <Marker key={well._id} position={[well.location.lat, well.location.lng]}>
                                    <Popup>
                                        <div className="text-sm">
                                            <strong>{well.name}</strong><br />
                                            Status: {well.status}<br />
                                            Production: {well.dailyProduction}
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapContainer>
                    </div>
                </div>
            </div>

            {/* Recent Wells Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold">Recent Wells</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Production</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {recentWells.map((well) => (
                                <tr key={well._id}>
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{well.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${well.status === 'active' ? 'bg-green-100 text-green-800' :
                                                well.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-red-100 text-red-800'}`}>
                                            {well.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500 capitalize">{well.type}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{well.dailyProduction} bbl</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
