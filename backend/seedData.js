import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Well from './models/Well.js';
import connectDB from './config/db.js';

dotenv.config();

// Sample users data
const users = [
    {
        email: 'admin@oil.com',
        password: 'admin123',
        role: 'admin',
    },
    {
        email: 'viewer@oil.com',
        password: 'viewer123',
        role: 'viewer',
    },
    {
        email: 'manager@oil.com',
        password: 'manager123',
        role: 'admin',
    },
];

// Sample wells data - Realistic oil wells in Tunisia
const wells = [
    {
        name: 'Ben Gardane-1',
        location: { lat: 33.1950, lng: 10.1639 },
        status: 'active',
        dailyProduction: 1250,
        commissionDate: new Date('2018-03-15'),
        depth: 3420,
        type: 'production',
    },
    {
        name: 'Djerba-North',
        location: { lat: 33.8050, lng: 10.5100 },
        status: 'active',
        dailyProduction: 2100,
        commissionDate: new Date('2016-07-22'),
        depth: 2850,
        type: 'production',
    },
    {
        name: 'Gabès-Central',
        location: { lat: 33.8833, lng: 10.0950 },
        status: 'maintenance',
        dailyProduction: 0,
        commissionDate: new Date('2019-11-08'),
        depth: 4100,
        type: 'production',
    },
    {
        name: 'Sfax-Platform',
        location: { lat: 34.7400, lng: 10.7600 },
        status: 'active',
        dailyProduction: 1850,
        commissionDate: new Date('2017-05-12'),
        depth: 3200,
        type: 'production',
    },
    {
        name: 'Mahres-B1',
        location: { lat: 34.2500, lng: 10.4200 },
        status: 'active',
        dailyProduction: 1420,
        commissionDate: new Date('2020-02-28'),
        depth: 2950,
        type: 'production',
    },
    {
        name: 'Chott-El-Gharsa',
        location: { lat: 34.5000, lng: 9.8000 },
        status: 'inactive',
        dailyProduction: 0,
        commissionDate: new Date('2021-09-15'),
        depth: 3800,
        type: 'exploration',
    },
    {
        name: 'Zarcine-Station',
        location: { lat: 33.5500, lng: 9.9500 },
        status: 'active',
        dailyProduction: 980,
        commissionDate: new Date('2019-06-20'),
        depth: 3150,
        type: 'production',
    },
    {
        name: 'Skhira-Offshore',
        location: { lat: 34.3200, lng: 9.9600 },
        status: 'active',
        dailyProduction: 1650,
        commissionDate: new Date('2015-12-10'),
        depth: 3350,
        type: 'production',
    },
    {
        name: 'Hamada-Injection',
        location: { lat: 33.7000, lng: 10.2500 },
        status: 'active',
        dailyProduction: 0,
        commissionDate: new Date('2020-08-05'),
        depth: 2700,
        type: 'injection',
    },
    {
        name: 'Doula-East',
        location: { lat: 33.3500, lng: 10.3800 },
        status: 'maintenance',
        dailyProduction: 0,
        commissionDate: new Date('2018-10-18'),
        depth: 3900,
        type: 'production',
    },
    {
        name: 'Kerkennah-West',
        location: { lat: 35.2000, lng: 10.2800 },
        status: 'active',
        dailyProduction: 1320,
        commissionDate: new Date('2019-04-25'),
        depth: 3100,
        type: 'production',
    },
    {
        name: 'Sousse-Coastal',
        location: { lat: 35.8230, lng: 10.6356 },
        status: 'active',
        dailyProduction: 1580,
        commissionDate: new Date('2017-01-30'),
        depth: 3250,
        type: 'production',
    },
];

const seedData = async () => {
    try {
        await connectDB();

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await User.deleteMany({});
        await Well.deleteMany({});
        console.log('✅ Existing data cleared');

        // Create users
        console.log('\n👥 Creating users...');
        const createdUsers = await User.create(users);
        console.log(`✅ ${createdUsers.length} users created:`);
        createdUsers.forEach(user => {
            console.log(`   - ${user.email} (${user.role})`);
        });

        // Create wells
        console.log('\n🛢️  Creating wells...');
        const createdWells = await Well.create(wells);
        console.log(`✅ ${createdWells.length} wells created`);

        // Display summary
        console.log('\n' + '='.repeat(60));
        console.log('📊 DATABASE SEEDED SUCCESSFULLY');
        console.log('='.repeat(60));

        console.log('\n🔐 LOGIN CREDENTIALS:');
        console.log('─'.repeat(60));
        console.log('Admin Account:');
        console.log('  Email:    admin@oil.com');
        console.log('  Password: admin123');
        console.log('  Role:     admin (Full Access)');
        console.log('');
        console.log('Manager Account:');
        console.log('  Email:    manager@oil.com');
        console.log('  Password: manager123');
        console.log('  Role:     admin (Full Access)');
        console.log('');
        console.log('Viewer Account:');
        console.log('  Email:    viewer@oil.com');
        console.log('  Password: viewer123');
        console.log('  Role:     viewer (Read Only)');

        console.log('\n📈 STATISTICS:');
        console.log('─'.repeat(60));
        const activeWells = createdWells.filter(w => w.status === 'active').length;
        const maintenanceWells = createdWells.filter(w => w.status === 'maintenance').length;
        const inactiveWells = createdWells.filter(w => w.status === 'inactive').length;
        const totalProduction = createdWells.reduce((sum, w) => sum + w.dailyProduction, 0);

        console.log(`  Total Wells:        ${createdWells.length}`);
        console.log(`  Active:             ${activeWells}`);
        console.log(`  Maintenance:        ${maintenanceWells}`);
        console.log(`  Inactive:           ${inactiveWells}`);
        console.log(`  Total Production:   ${totalProduction.toLocaleString()} barrels/day`);
        console.log('─'.repeat(60));

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
