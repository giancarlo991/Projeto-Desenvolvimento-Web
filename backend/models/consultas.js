const { sequelize } = require('./db.js'); 
const sequelize = db.sequelize;
const Sequelize = db.Sequelize;

const Consultas = sequelize.define('consultas', {
        id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            primaryKey: true,
            autoIncrement: true
        },
        data_hora: {
            type: Sequelize.DATE,
            allowNull: false
        },
        id_paciente: {
            type: Sequelize.INTEGER
        },
        id_medico: {
            type: Sequelize.INTEGER
        },
        id_atendente: {
            type: Sequelize.INTEGER
        }
    
    }, {
        freezeTableName: true 
    });

module.exports = Consultas;

