const { sequelize } = require('./db.js'); 
const sequelize = db.sequelize;
const Sequelize = db.Sequelize;

const Atendentes = sequelize.define('paciente', {
    id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: Sequelize.STRING(64),
        allowNull: false
    },
    funcao: {
        type: Sequelize.STRING(40)
    }

}, {
    freezeTableName: true 
});

module.exports = Atendentes;