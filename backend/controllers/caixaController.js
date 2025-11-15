const express = require('express')
const router = express.Router()

const { Caixa } = require('../models/db')

router.get('/', async (req, res) => {
    const lancamentos = await Caixa.findAll();
    res.status(200).json(lancamentos);
});

router.post('/', async (req, res) => {
    try {
        const { valor } = req.body;
        const { forma_de_pagamento } = req.body;
        const { id_consulta } = req.body;

        const newLancamento = await Caixa.create({ valor, forma_de_pagamento, id_consulta });
        res.status(200).json({ message: 'Cadastrado com sucesso' });
    } catch (error) {
        console.error("ERRO DETALHADO:", error);
        res.status(500).json({ 
            message: "Erro ao cadastrar lançamento no caixa",
            error: error.message 
        });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const lancamento = await Caixa.findByPk(req.params.id);
    res.status(200).json(lancamento);
});

router.delete('/:id', async (req, res) => {
    await Caixa.destroy({
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Excluido com sucesso' });
});

router.put('/:id', async (req, res) => {
    const { valor } = req.body;
    const { forma_de_pagamento } = req.body;
    const { id_consulta } = req.body;

    await Caixa.update({ valor, forma_de_pagamento, id_consulta }, {
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Atualizado com sucesso' });
});

module.exports = router;