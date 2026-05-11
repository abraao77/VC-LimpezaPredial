const express = require('express');
const { authenticate } = require('../middlewares/auth');
const Resident = require('../models/Resident');

const router = express.Router();

// Obter todos os moradores (sem senha)
router.get('/', authenticate, async (req, res) => {
  try {
    const residents = await Resident.find({ isActive: true })
      .select('-password')
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      residents
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao listar moradores',
      error: error.message
    });
  }
});

// Obter morador por ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const resident = await Resident.findById(req.params.id)
      .select('-password');

    if (!resident) {
      return res.status(404).json({
        success: false,
        message: 'Morador não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      resident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao obter morador',
      error: error.message
    });
  }
});

module.exports = router;
