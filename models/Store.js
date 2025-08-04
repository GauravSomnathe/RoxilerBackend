// backend/models/Store.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Store = sequelize.define('Store', {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(400),
      allowNull: false,
    },
    owner_id: {
  type: DataTypes.BIGINT,
  allowNull: true,
  }
,
    createdAt: {
      type: DataTypes.DATE,
      field: 'created_at',
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      field: 'updated_at',
      allowNull: true,
      defaultValue: DataTypes.NOW,
    }
  }, {
    tableName: 'stores',
    timestamps: true,
    underscored: true,
  });

  return Store;
};
