const express = require('express')
const router = express.Router()

const { Atendente } = require('../models/db')

router.get('/', async (req, res) => {
    const atendentes = await Atendente.findAll();
    res.status(200).json(atendentes);
});

router.post('/', async (req, res) => {
    try {
        const { nome } = req.body;
        const { funcao } = req.body;

        const newAtendente = await Atendente.create({ nome, funcao });
        res.status(200).json({ message: 'Cadastrado com sucesso' });
    } catch (error) {
        console.error("ERRO DETALHADO:", error);
        res.status(500).json({ 
            message: "Erro ao cadastrar atendente",
            error: error.message 
        });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const atendente = await Atendente.findByPk(req.params.id);
    res.status(200).json(atendente);
});

router.delete('/:id', async (req, res) => {
    await Atendente.destroy({
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Excluido com sucesso' });
});

router.put('/:id', async (req, res) => {
    const { nome } = req.body;
    const { funcao } = req.body;

    await Atendente.update({ nome, funcao }, {
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Atualizado com sucesso' });
});

module.exports = router;