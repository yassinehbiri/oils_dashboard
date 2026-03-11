import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { ArrowLeft, Calendar, Ruler, Activity, Edit, Trash2 } from 'lucide-react';
import api from '../services/api';
import useAuth from '../hooks/useAuth';
import Button from '../components/Button';
import toast from 'react-hot-toast';

const WellDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [well, setWell] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWell = async () => {
            try {
                const { data } = await api.get(`/wells/${id}`);
                setWell(data);
            } catch (error) {
                toast.error('Error fetching well details');
                navigate('/wells');
            } finally {
                setLoading(false);
            }
        };
        fetchWell();
    }, [id, navigate]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this well? THIS ACTION CANNOT BE UNDONE.')) {
            try {
                await api.delete(`/wells/${id}`);
                toast.success('Well deleted');
                navigate('/wells');
            } catch (error) {
                toast.error('Failed to delete well');
            }
        }
    };

    if (loading) return <div className="p-8">Loading details...</div>;
    if (!well) return null;

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-primary mb-4">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back to List
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-primary mb-2">{well.name}</h1>
                    <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold 
                            ${well.status === 'active' ? 'bg-green-100 text-green-800' :
                                well.status === 'maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'}`}>
                            {well.status.toUpperCase()}
                        </span>
                        <span className="text-gray-500 capitalize">{well.type} Well</span>
                    </div>
                </div>

                {user?.role === 'admin' && (
                    <div className="flex gap-3">
                        <Link to={`/wells/${id}/edit`}>
                            <Button variant="secondary" className="flex items-center gap-2">
                                <Edit className="h-4 w-4" /> Edit
                            </Button>
                        </Link>
                        <Button variant="danger" onClick={handleDelete} className="flex items-center gap-2">
                            <Trash2 className="h-4 w-4" /> Delete
                        </Button>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Info Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 space-y-6 md:col-span-1">
                    <h3 className="text-lg font-semibold border-b pb-2">Specifications</h3>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-500 flex items-center gap-2">
                                <Ruler className="h-4 w-4" /> Depth
                            </span>
                            <span className="font-medium">{well.depth} m</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-500 flex items-center gap-2">
                                <Activity className="h-4 w-4" /> Daily Prod
                            </span>
                            <span className="font-medium">{well.dailyProduction} bbl</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-500 flex items-center gap-2">
                                <Calendar className="h-4 w-4" /> Commissioned
                            </span>
                            <span className="font-medium">
                                {new Date(well.commissionDate).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Map Card */}
                <div className="bg-white rounded-xl shadow-sm p-6 md:col-span-2 flex flex-col">
                    <h3 className="text-lg font-semibold border-b pb-2 mb-4">Location</h3>
                    <div className="flex-1 min-h-[300px] rounded-lg overflow-hidden relative z-0">
                        <MapContainer
                            center={[well.location.lat, well.location.lng]}
                            zoom={10}
                            style={{ height: '100%', width: '100%' }}
                        >
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={[well.location.lat, well.location.lng]}>
                                <Popup>{well.name}</Popup>
                            </Marker>
                        </MapContainer>
                    </div>
                    <div className="mt-4 text-sm text-gray-500 text-right">
                        Lat: {well.location.lat}, Lng: {well.location.lng}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WellDetail;
