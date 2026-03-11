import { ArrowUp, ArrowDown, Activity } from 'lucide-react';

const Card = ({ title, value, icon: Icon, trend, trendValue, color = 'primary' }) => {
    const colorClasses = {
        primary: 'bg-blue-50 text-blue-600',
        success: 'bg-green-50 text-green-600',
        warning: 'bg-yellow-50 text-yellow-600',
        danger: 'bg-red-50 text-red-600',
    };

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
                <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
                    {Icon ? <Icon className="h-5 w-5" /> : <Activity className="h-5 w-5" />}
                </div>
            </div>

            <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-gray-900">{value}</span>
            </div>

            {(trend || trendValue) && (
                <div className="mt-4 flex items-center text-sm">
                    {trend === 'up' ? (
                        <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                        <ArrowDown className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                        {trendValue}
                    </span>
                    <span className="text-gray-400 ml-2">vs last month</span>
                </div>
            )}
        </div>
    );
};

export default Card;
