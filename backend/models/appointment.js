'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Appointment extends Model {
        static associate(models) {
            Appointment.belongsTo(models.Patient, { foreignKey: 'patientId', as: 'patient' });
            Appointment.belongsTo(models.Doctor, { foreignKey: 'doctorId', as: 'doctor' });
            Appointment.hasOne(models.Prescription, { foreignKey: 'appointmentId', as: 'prescription' });
        }
    }
    Appointment.init({
        patientId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        doctorId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        time: {
            type: DataTypes.TIME,
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled'),
            defaultValue: 'pending'
        }
    }, {
        sequelize,
        modelName: 'Appointment',
    });
    return Appointment;
};
