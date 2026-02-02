'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Doctor extends Model {
        static associate(models) {
            Doctor.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
            Doctor.hasMany(models.Appointment, { foreignKey: 'doctorId', as: 'appointments' });
        }
    }
    Doctor.init({
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'Users', key: 'id' }
        },
        specialization: DataTypes.STRING,
        consultationFees: DataTypes.FLOAT,
        availability: DataTypes.STRING // e.g. "Mon-Fri 9am-5pm"
    }, {
        sequelize,
        modelName: 'Doctor',
    });
    return Doctor;
};
