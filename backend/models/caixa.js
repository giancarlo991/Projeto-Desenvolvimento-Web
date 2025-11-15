const { sequelize } = require('./db.js'); 
const sequelize = db.sequelize;
const Sequelize = db.Sequelize;

const Caixa = sequelize.define('paciente', {


    id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    valor: {
        type: Sequelize.DECIMAL(10,2),
        allowNull: false,
    },
    forma_de_pagamento: {
        type: Sequelize.STRING(16)
    },
    id_consulta: {
        type: Sequelize.INTEGER,
        allowNull: false
    },

}, {
    freezeTableName: true 
});

module.exports = Caixa;