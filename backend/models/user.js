'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            // User has one Doctor or Patient profile
            User.hasOne(models.Doctor, { foreignKey: 'userId', as: 'doctorProfile', onDelete: 'CASCADE' });
            User.hasOne(models.Patient, { foreignKey: 'userId', as: 'patientProfile', onDelete: 'CASCADE' });
        }
    }
    User.init({
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { isEmail: true }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false // Enforce phone as per prompt "Email/Phone" login
        },
        role: {
            type: DataTypes.ENUM('admin', 'doctor', 'patient'),
            defaultValue: 'patient'
        },
        isVerified: { // For doctor verification
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }, {
        sequelize,
        modelName: 'User',
    });
    return User;
};
