const mongoose = require('mongoose');
const path = require('path');
const User = require('../models/User');

require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const createAdmin = async () => {
    try {
        if (!process.env.MONGO_URI) { 
            console.error('❌ MONGO_URI não encontrada no .env');
            process.exit(1);
        }

        console.log('🔗 Conectando ao MongoDB...');
        await mongoose.connect(process.env.MONGO_URI); 
        console.log('✅ Conectado ao MongoDB');

        const adminExists = await User.findOne({ email: 'admin@eventos.com' });

        if (adminExists) {
            console.log('⚠️  Admin já existe no banco!');
            console.log('📧 Email:', adminExists.email);
            console.log('👤 Role:', adminExists.role);
            await mongoose.connection.close();
            return;
        }

        const admin = await User.create({
            name: 'Administrador',
            email: 'admin@eventos.com',
            password: 'admin321',
            role: 'admin'
        });

        console.log('🎉 Admin criado com sucesso!');
        console.log('📧 Email: admin@eventos.com');
        console.log('🔑 Senha: admin321');
        console.log('👤 Role:', admin.role);

        await mongoose.connection.close();
        console.log('✅ Conexão fechada');
        process.exit(0);
    } catch (error) {
        console.error('❌ Erro ao criar admin:', error.message);
        process.exit(1);
    }
};

createAdmin();