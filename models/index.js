// backend/models/index.js
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename); // Gets 'index.js'
const sequelize = require('../config/db'); // Import your initialized Sequelize instance



const db = {}; // This object will hold all your models

// Read all .js files in the current directory (models folder)
fs
  .readdirSync(__dirname)
  .filter(file => {
    // Filter out index.js itself, and non-JavaScript files
    return (
      file.indexOf('.') !== 0 && // Not a hidden file
      file !== basename &&      // Not index.js itself
      file.slice(-3) === '.js'  // Is a .js file
    );
  })
  .forEach(file => {
    // For each model file (e.g., User.js, Store.js)
    // Require the model file, passing the sequelize instance and DataTypes
    // The model file should export a function that defines the model
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    // Add the model to the 'db' object using its name (e.g., db.User, db.Store)
    db[model.name] = model;
  });

// Set up associations if any models have an 'associate' method
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize; // Attach the sequelize instance
db.Sequelize = Sequelize; // Attach the Sequelize library itself

db.User.hasMany(db.Rating, { foreignKey: 'user_id' });
db.Rating.belongsTo(db.User, { foreignKey: 'user_id' });

db.Store.hasMany(db.Rating, { foreignKey: 'store_id' });
db.Rating.belongsTo(db.Store, { foreignKey: 'store_id' });



module.exports = db; // Export the 'db' object containing all models




