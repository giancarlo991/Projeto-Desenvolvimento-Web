const { sequelize } = require('./db.js'); 
const sequelize = db.sequelize;
const Sequelize = db.Sequelize;
const Especialidade = sequelize.define('paciente', {


    rqe: {
        type: Sequelize.STRING(10),
        primaryKey: true
    },
    id_medico: {
        type: Sequelize.INTEGER,
    }
}, {
    freezeTableName: true 
});

module.exports = Especialidade;


