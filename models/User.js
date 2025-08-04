// backend/models/User.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED, // Matches bigint unsigned
      primaryKey: true,
      autoIncrement: true,           // Matches auto_increment
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(60),    // Matches varchar(60)
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(255),   // Matches varchar(255)
      allowNull: false,
      unique: true,                  // Matches UNI key
      validate: {
        isEmail: true,               // Ensures email format
      },
    },
    password: {
      type: DataTypes.STRING(255),   // Matches varchar(255)
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(400),   // Matches varchar(400)
      allowNull: true,               // Matches YES (Nullable)
    },
    role: {
      type: DataTypes.ENUM('admin', 'normal', 'store_owner'), // EXACTLY matches MySQL enum values
      allowNull: true,               // Matches YES (Nullable)
      // defaultValue: 'admin',        // Matches MySQL default
    },
    createdAt: {                     // Sequelize's default for created_at
      type: DataTypes.DATE,
      field: 'created_at',           // Maps to created_at in DB
      allowNull: true,               // Matches YES (Nullable)
      defaultValue: DataTypes.NOW,   // Matches CURRENT_TIMESTAMP behavior
    },
    updatedAt: {                     // Sequelize's default for updated_at
      type: DataTypes.DATE,
      field: 'updated_at',           // Maps to updated_at in DB (you might need to add this column to your DB if not present)
      allowNull: true,
      defaultValue: DataTypes.NOW,
    }
  }, {
    tableName: 'users',              // Explicitly sets table name to 'users'
    timestamps: true,                // Enables createdAt and updatedAt automatic fields
    underscored: true,               // Ensures Sequelize uses snake_case for auto-generated timestamps (created_at, updated_at)
  });

  // Associations would go here if you have other models linked to User
  // User.associate = (models) => {
  //   User.hasMany(models.Order, { foreignKey: 'user_id' });
  // };

  return User;
};