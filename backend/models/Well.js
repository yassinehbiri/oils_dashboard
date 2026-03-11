import mongoose from 'mongoose';

const wellSchema = mongoose.Schema({
    name: { type: String, required: true },
    location: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'maintenance'],
        required: true,
    },
    dailyProduction: { type: Number, default: 0 },
    commissionDate: { type: Date },
    depth: { type: Number },
    type: {
        type: String,
        enum: ['production', 'exploration', 'injection'],
        required: true,
    },
}, {
    timestamps: true,
});

const Well = mongoose.model('Well', wellSchema);
export default Well;
