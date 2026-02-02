const { User } = require('./models');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config();

const createAdmin = async () => {
    const email = 'admin@example.com';
    const password = 'adminpassword123';
    const name = 'Super Admin';
    const phone = '0000000000';

    try {
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            console.log('Admin user already exists.');
            // Update to ensure role is admin just in case
            existingUser.role = 'admin';
            await existingUser.save();
            console.log('User role updated to admin.');
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            role: 'admin',
            isVerified: true
        });

        console.log(`Admin created successfully!`);
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);

    } catch (error) {
        console.error('Error creating admin:', error);
    }
};

createAdmin();
