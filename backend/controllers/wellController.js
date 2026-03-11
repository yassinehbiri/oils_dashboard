import Well from '../models/Well.js';

// @desc    Get all wells
// @route   GET /api/wells
// @access  Private
const getWells = async (req, res) => {
    try {
        const wells = await Well.find({});
        res.json(wells);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single well
// @route   GET /api/wells/:id
// @access  Private
const getWellById = async (req, res) => {
    try {
        const well = await Well.findById(req.params.id);
        if (well) {
            res.json(well);
        } else {
            res.status(404).json({ message: 'Well not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a well
// @route   POST /api/wells
// @access  Private/Admin
const createWell = async (req, res) => {
    try {
        const { name, location, status, dailyProduction, commissionDate, depth, type } = req.body;
        const well = new Well({
            name,
            location,
            status,
            dailyProduction,
            commissionDate,
            depth,
            type,
        });

        const createdWell = await well.save();
        res.status(201).json(createdWell);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a well
// @route   PUT /api/wells/:id
// @access  Private/Admin
const updateWell = async (req, res) => {
    try {
        const well = await Well.findById(req.params.id);

        if (well) {
            well.name = req.body.name || well.name;
            well.location = req.body.location || well.location;
            well.status = req.body.status || well.status;
            well.dailyProduction = req.body.dailyProduction || well.dailyProduction;
            well.commissionDate = req.body.commissionDate || well.commissionDate;
            well.depth = req.body.depth || well.depth;
            well.type = req.body.type || well.type;

            const updatedWell = await well.save();
            res.json(updatedWell);
        } else {
            res.status(404).json({ message: 'Well not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a well
// @route   DELETE /api/wells/:id
// @access  Private/Admin
const deleteWell = async (req, res) => {
    try {
        const well = await Well.findById(req.params.id);

        if (well) {
            await well.deleteOne();
            res.json({ message: 'Well removed' });
        } else {
            res.status(404).json({ message: 'Well not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get well stats
// @route   GET /api/wells/stats
// @access  Private
const getWellStats = async (req, res) => {
    try {
        const totalWells = await Well.countDocuments();
        const activeWells = await Well.countDocuments({ status: 'active' });

        const production = await Well.aggregate([
            { $group: { _id: null, totalProduction: { $sum: '$dailyProduction' } } }
        ]);
        const totalProduction = production.length > 0 ? production[0].totalProduction : 0;

        const depth = await Well.aggregate([
            { $group: { _id: null, avgDepth: { $avg: '$depth' } } }
        ]);
        const avgDepth = depth.length > 0 ? depth[0].avgDepth : 0;

        res.json({
            totalWells,
            activeWells,
            totalProduction,
            avgDepth: Math.round(avgDepth)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getWells, getWellById, createWell, updateWell, deleteWell, getWellStats };
