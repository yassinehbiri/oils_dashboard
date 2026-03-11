import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '../services/api';
import Button from '../components/Button';
import toast from 'react-hot-toast';

const schema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    lat: z.coerce.number().min(-90).max(90),
    lng: z.coerce.number().min(-180).max(180),
    status: z.enum(['active', 'inactive', 'maintenance']),
    dailyProduction: z.coerce.number().min(0),
    depth: z.coerce.number().min(0),
    type: z.enum(['production', 'exploration', 'injection']),
    commissionDate: z.string().nonempty('Date is required'),
});

const WellForm = () => {
    const { id } = useParams();
    const isEditMode = !!id;
    const navigate = useNavigate();

    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            status: 'active',
            type: 'production',
            dailyProduction: 0,
            depth: 0,
        }
    });

    useEffect(() => {
        if (isEditMode) {
            api.get(`/wells/${id}`)
                .then(({ data }) => {
                    setValue('name', data.name);
                    setValue('lat', data.location.lat);
                    setValue('lng', data.location.lng);
                    setValue('status', data.status);
                    setValue('dailyProduction', data.dailyProduction);
                    setValue('depth', data.depth);
                    setValue('type', data.type);
                    setValue('commissionDate', new Date(data.commissionDate).toISOString().split('T')[0]);
                })
                .catch(() => toast.error('Failed to load well data'));
        }
    }, [isEditMode, id, setValue]);

    const onSubmit = async (data) => {
        try {
            const payload = {
                ...data,
                location: { lat: data.lat, lng: data.lng }
            };

            if (isEditMode) {
                await api.put(`/wells/${id}`, payload);
                toast.success('Well updated successfully');
            } else {
                await api.post('/wells', payload);
                toast.success('Well created successfully');
            }
            navigate('/wells');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-bold mb-6 text-primary">
                {isEditMode ? 'Edit Well' : 'Add New Well'}
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Well Name</label>
                    <input
                        {...register('name')}
                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
                        <input
                            type="number" step="any"
                            {...register('lat')}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        />
                        {errors.lat && <p className="text-red-500 text-sm mt-1">{errors.lat.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
                        <input
                            type="number" step="any"
                            {...register('lng')}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        />
                        {errors.lng && <p className="text-red-500 text-sm mt-1">{errors.lng.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                            {...register('status')}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="maintenance">Maintenance</option>
                        </select>
                        {errors.status && <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select
                            {...register('type')}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        >
                            <option value="production">Production</option>
                            <option value="exploration">Exploration</option>
                            <option value="injection">Injection</option>
                        </select>
                        {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Daily Production (bbl)</label>
                        <input
                            type="number"
                            {...register('dailyProduction')}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        />
                        {errors.dailyProduction && <p className="text-red-500 text-sm mt-1">{errors.dailyProduction.message}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Depth (m)</label>
                        <input
                            type="number"
                            {...register('depth')}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                        />
                        {errors.depth && <p className="text-red-500 text-sm mt-1">{errors.depth.message}</p>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Commission Date</label>
                    <input
                        type="date"
                        {...register('commissionDate')}
                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-secondary"
                    />
                    {errors.commissionDate && <p className="text-red-500 text-sm mt-1">{errors.commissionDate.message}</p>}
                </div>

                <div className="flex gap-4 pt-4">
                    <Button type="button" variant="secondary" onClick={() => navigate('/wells')} className="w-1/3">
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="w-2/3">
                        {isEditMode ? 'Update Well' : 'Create Well'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default WellForm;
