'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Patient extends Model {
        static associate(models) {
            Patient.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
            Patient.hasMany(models.Appointment, { foreignKey: 'patientId', as: 'appointments' });
        }
    }
    Patient.init({
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'Users', key: 'id' }
        },
        dateOfBirth: DataTypes.DATEONLY,
        bloodGroup: DataTypes.STRING,
        gender: DataTypes.STRING,
        address: DataTypes.TEXT
    }, {
        sequelize,
        modelName: 'Patient',
    });
    return Patient;
};
