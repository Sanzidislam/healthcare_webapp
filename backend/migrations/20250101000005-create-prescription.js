'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Prescriptions', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER
            },
            appointmentId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'Appointments',
                    key: 'id'
                },
                onDelete: 'CASCADE'
            },
            medicines: {
                type: Sequelize.JSON,
                allowNull: false
            },
            diagnosis: {
                type: Sequelize.TEXT
            },
            notes: {
                type: Sequelize.TEXT
            },
            createdAt: {
                allowNull: false,
                type: Sequelize.DATE
            },
            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE
            }
        });
    },
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('Prescriptions');
    }
};
