require('dotenv').config();

const app = require('./src/app');
const mongoose = require('mongoose');
const User = require('./src/models/User');

const PORT = process.env.PORT || 5000;

const createAdminIfNotExists = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@eventos.com' });

    if (!adminExists) {
      console.log('📝 Criando usuário admin padrão...');
      await User.create({
        name: 'Administrador',
        email: 'admin@eventos.com',
        password: 'admin321',
        role: 'admin'
      });
      console.log('✅ Admin criado! Email: admin@eventos.com | Senha: admin321');
    } else {
      console.log('✅ Admin já existe no banco');
    }
  } catch (error) {
    console.error('❌ Erro ao criar admin:', error.message);
  }
};

if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
      console.log('✅ Conectado ao MongoDB');
      
      await createAdminIfNotExists();
      
      app.listen(PORT, () => {
        console.log(`🚀 Servidor rodando na porta ${PORT}`);
        console.log(`📍 http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error('❌ Erro ao conectar ao MongoDB:', error.message);
      process.exit(1);
    });
}

module.exports = app;