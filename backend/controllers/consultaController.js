const express = require('express')
const router = express.Router()

const { Consulta } = require('../models/db')

router.get('/', async (req, res) => {
    const consultas = await Consulta.findAll();
    res.status(200).json(consultas);
});

router.post('/', async (req, res) => {
    try {
        const { data_hora } = req.body;
        const { id_paciente } = req.body;
        const { id_medico } = req.body;
        const { id_atendente } = req.body;

        const newConsulta = await Consulta.create({ data_hora, id_paciente, id_medico, id_atendente });
        res.status(200).json({ message: 'Cadastrado com sucesso' });
    } catch (error) {
        console.error("ERRO DETALHADO:", error);
        res.status(500).json({ 
            message: "Erro ao cadastrar consulta",
            error: error.message 
        });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const consulta = await Consulta.findByPk(req.params.id);
    res.status(200).json(consulta);
});

router.delete('/:id', async (req, res) => {
    await Consulta.destroy({
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Excluido com sucesso' });
});

router.put('/:id', async (req, res) => {
    const { data_hora } = req.body;
    const { id_paciente } = req.body;
    const { id_medico } = req.body;
    const { id_atendente } = req.body;

    await Consulta.update({ data_hora, id_paciente, id_medico, id_atendente }, {
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Atualizado com sucesso' });
});

module.exports = router;