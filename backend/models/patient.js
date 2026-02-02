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
        address: DataTypes.TEXT,
        occupation: DataTypes.STRING,
        emergencyPhone: DataTypes.STRING,
        height: DataTypes.FLOAT, // in cm
        weight: DataTypes.FLOAT, // in kg
        allergies: DataTypes.TEXT,
        currentMedications: DataTypes.TEXT,
        familyHistory: DataTypes.TEXT,
        pastMedicalHistory: DataTypes.TEXT
    }, {
        sequelize,
        modelName: 'Patient',
    });
    return Patient;
};
