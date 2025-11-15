const express = require('express')
const router = express.Router()

const { Medico } = require('../models/db')

router.get('/', async (req, res) => {
    const medicos = await Medico.findAll();
    res.status(200).json(medicos);
});

router.post('/', async (req, res) => {
    try {
        const { nome } = req.body;
        const { crm } = req.body;
        const { telefone } = req.body;
        const { id_especialidade } = req.body;

        const newMedico = await Medico.create({ nome, crm, telefone, id_especialidade });
        res.status(200).json({ message: 'Cadastrado com sucesso' });
    } catch (error) {
        console.error("ERRO DETALHADO:", error);
        res.status(500).json({ 
            message: "Erro ao cadastrar medico",
            error: error.message 
        });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const medico = await Medico.findByPk(req.params.id);
    res.status(200).json(medico);
});

router.delete('/:id', async (req, res) => {
    await Medico.destroy({
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Excluido com sucesso' });
});

router.put('/:id', async (req, res) => {
    const { nome } = req.body;
    const { crm } = req.body;
    const { telefone } = req.body;
    const { id_especialidade } = req.body;

    await Medico.update({ nome, crm, telefone, id_especialidade }, {
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Atualizado com sucesso' });
});

module.exports = router;