const express = require('express')
const router = express.Router()

const { Paciente } = require('../models/paciente')

router.get('/', async (req, res) => {
    const pacientes = await Paciente.findAll();
    res.status(200).json(pacientes);
});

router.post('/', async (req, res) => {
    const { nome } = req.body;
    const { cpf } = req.body;
    const { telefone } = req.body;
    const { endereco } = req.body;

    const newPaciente = await Paciente.create({ nome, cpf, telefone, endereco});
    res.status(200).json({ message: 'Cadastrado com sucesso' });
});

router.get('/:cpf', async (req, res) => {
    const paciente = await Paciente.findByPk(req.params.cpf);
    res.status(200).json(paciente);
});


router.delete('/:cpf', async (req, res) => {
    await Paciente.destroy({
        where: { cpf: req.params.cpf }
    });
    res.json({ message: "Excluído com sucesso" });
});


// Altera Paciente por ID (PUT)
router.put('/:cpf', async (req, res) => {
    await Paciente.update(req.body, {
        where: { cpf: req.params.cpf }
    });
    res.json({ message: "Atualizado com sucesso" });
});


module.exports = router;