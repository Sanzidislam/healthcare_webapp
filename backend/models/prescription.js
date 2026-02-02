'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Prescription extends Model {
        static associate(models) {
            Prescription.belongsTo(models.Appointment, { foreignKey: 'appointmentId', as: 'appointment' });
        }
    }
    Prescription.init({
        appointmentId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        medicines: {
            type: DataTypes.JSON, // Storing list of medicines
            allowNull: false
        },
        diagnosis: DataTypes.TEXT,
        notes: DataTypes.TEXT
    }, {
        sequelize,
        modelName: 'Prescription',
    });
    return Prescription;
};
