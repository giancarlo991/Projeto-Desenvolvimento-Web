const { sequelize } = require('./db.js'); 
const sequelize = db.sequelize;
const Sequelize = db.Sequelize;
    const Medico = sequelize.define('medico', {

        nome: {
            type: Sequelize.STRING(64),
            allowNull: false
        },
        cpf: {
            type: Sequelize.STRING(11),
            allowNull: false,
            primaryKey: true
        },
        telefone: {
            type: Sequelize.STRING(15)
        },

    }, {
        freezeTableName: true
    });

module.exports = Medico;




