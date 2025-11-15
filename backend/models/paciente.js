const db = require('./db');
const sequelize = db.sequelize;
const Sequelize = db.Sequelize;

const Paciente = sequelize.define('paciente', {
    cpf: {
        type: Sequelize.STRING(11),
        allowNull: false,
        primaryKey: true
    },
    nome: {
        type: Sequelize.STRING(64),
        allowNull: false
    },
    telefone: {
        type: Sequelize.STRING(15)
    },
    endereco: {
        type: Sequelize.STRING(100)
    }
}, {
    freezeTableName: true
});

module.exports = { Paciente };
