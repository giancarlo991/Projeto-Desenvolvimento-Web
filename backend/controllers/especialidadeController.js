const express = require('express')
const router = express.Router()

const { Especialidade } = require('../models/db')

router.get('/', async (req, res) => {
    const especialidades = await Especialidade.findAll();
    res.status(200).json(especialidades);
});

router.post('/', async (req, res) => {
    try {
        const { nome } = req.body;

        const newEspecialidade = await Especialidade.create({ nome });
        res.status(200).json({ message: 'Cadastrado com sucesso' });
    } catch (error) {
        console.error("ERRO DETALHADO:", error);
        res.status(500).json({ 
            message: "Erro ao cadastrar especialidade",
            error: error.message 
        });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const especialidade = await Especialidade.findByPk(req.params.id);
    res.status(200).json(especialidade);
});

router.delete('/:id', async (req, res) => {
    await Especialidade.destroy({
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Excluido com sucesso' });
});

router.put('/:id', async (req, res) => {
    const { nome } = req.body;

    await Especialidade.update({ nome }, {
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Atualizado com sucesso' });
});

module.exports = router;