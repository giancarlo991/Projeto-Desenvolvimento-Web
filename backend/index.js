const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const app = express()
const port = 8081

const db = require('./models/db')

const pacienteRoutes = require('./controllers/pacienteController');
const medicoRoutes = require('./controllers/medicoController');
const especialidadeRoutes = require('./controllers/especialidadeController');
const atendenteRoutes = require('./controllers/atendenteController');
const consultaRoutes = require('./controllers/consultaController');
const caixaRoutes = require('./controllers/caixaController');

app.use(bodyParser.json())
app.use(cors())

app.get('/', (req, res) => res.send('API Consultório rodando!'))

app.use('/pacientes', pacienteRoutes);
app.use('/medicos', medicoRoutes);
app.use('/especialidades', especialidadeRoutes);
app.use('/atendentes', atendenteRoutes);
app.use('/consultas', consultaRoutes);
app.use('/caixa', caixaRoutes);

app.listen(port, async () => {
    try {
        await db.sequelize.sync({});
        console.log('Banco de dados "atividade_dw" sincronizado com sucesso.');
    
    } catch (error) {
        console.error('ERRO ao sincronizar o banco de dados:', error);
    }
    
    console.log(`Servidor rodando em ${port}! (http://localhost:${port})`)
});