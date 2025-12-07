const { sequelize } = require('./config');
const fs = require('fs');
const path = require('path');

const runMigrations = async () => {
  try {
    // Test the connection
    await sequelize.authenticate();
    console.log('Connection to the database has been established successfully.');

    // Import models
    const modelsPath = path.join(__dirname, 'models');
    const modelFiles = fs.readdirSync(modelsPath).filter(file => file.endsWith('.js'));
    
    for (const file of modelFiles) {
      const model = require(path.join(modelsPath, file));
      await model.sync({ alter: true });
      console.log(`Model ${model.name} synchronized`);
    }

    console.log('Database migration completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error during database migration:', error);
    process.exit(1);
  }
};

runMigrations();
