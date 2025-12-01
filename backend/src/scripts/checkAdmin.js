const mongoose = require('mongoose');
const path = require('path');
const User = require('../models/User');

require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const checkAdmin = async () => {
    try {
        console.log('🔗 Conectando ao MongoDB...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Conectado ao MongoDB');

        const admin = await User.findOne({ email: 'admin@eventos.com' });

        if (admin) {
            console.log('✅ Admin encontrado!');
            console.log('📧 Email:', admin.email);
            console.log('👤 Role:', admin.role);
            console.log('🔑 Password hash:', admin.password);
        } else {
            console.log('❌ Admin NÃO encontrado no banco!');
        }

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Erro:', error.message);
        process.exit(1);
    }
};

checkAdmin();