const db = require('./db');
const { Paciente } = require('./paciente');

db.Paciente = Paciente; // registra o modelo dentro do "db"

module.exports = db;
