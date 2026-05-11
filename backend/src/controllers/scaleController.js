const Scale = require('../models/Scale');
const Resident = require('../models/Resident');
const Notification = require('../models/Notification');

// Criar nova escala
const createScale = async (req, res) => {
  try {
    const { week, year, resident, startDate, endDate, frequency, areas } = req.body;

    if (!week || !year || !resident) {
      return res.status(400).json({
        success: false,
        message: 'Semana, ano e morador são obrigatórios'
      });
    }

    // Verificar se morador existe
    const existingResident = await Resident.findById(resident);
    if (!existingResident) {
      return res.status(404).json({
        success: false,
        message: 'Morador não encontrado'
      });
    }

    const scale = new Scale({
      week,
      year,
      resident,
      startDate: startDate || new Date(),
      endDate: endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      frequency: frequency || 'semanal',
      areas: areas || ['escadas', 'corredor'],
      createdBy: req.user.id
    });

    await scale.save();
    await scale.populate('resident', 'name email apartment');

    // Enviar notificação
    await Notification.create({
      resident: resident,
      type: 'inicio-semana',
      title: 'Nova Escala de Limpeza',
      message: `Você foi designado para limpar ${areas?.join(', ') || 'áreas comuns'} até ${new Date(endDate).toLocaleDateString('pt-BR')}.`,
      relatedScale: scale._id,
      channels: { system: true }
    });

    res.status(201).json({
      success: true,
      message: 'Escala criada com sucesso',
      scale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao criar escala',
      error: error.message
    });
  }
};

// Obter escala atual
const getCurrentScale = async (req, res) => {
  try {
    const scale = await Scale.findOne({
      status: 'ativo'
    }).populate('resident', 'name email apartment phone');

    if (!scale) {
      return res.status(404).json({
        success: false,
        message: 'Nenhuma escala ativa encontrada'
      });
    }

    res.status(200).json({
      success: true,
      scale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar escala',
      error: error.message
    });
  }
};

// Listar escalas por período
const listScalesByPeriod = async (req, res) => {
  try {
    const { week, year, resident } = req.query;

    let filter = {};
    if (week) filter.week = parseInt(week);
    if (year) filter.year = parseInt(year);
    if (resident) filter.resident = resident;

    const scales = await Scale.find(filter)
      .populate('resident', 'name email apartment phone')
      .sort({ week: 1, year: -1 });

    res.status(200).json({
      success: true,
      scales
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao listar escalas',
      error: error.message
    });
  }
};

// Editar escala
const updateScale = async (req, res) => {
  try {
    const { id } = req.params;
    const { resident, startDate, endDate, frequency, areas, status } = req.body;

    const scale = await Scale.findByIdAndUpdate(
      id,
      {
        resident,
        startDate,
        endDate,
        frequency,
        areas,
        status,
        updatedAt: new Date()
      },
      { new: true }
    ).populate('resident', 'name email apartment');

    if (!scale) {
      return res.status(404).json({
        success: false,
        message: 'Escala não encontrada'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Escala atualizada com sucesso',
      scale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao atualizar escala',
      error: error.message
    });
  }
};

// Deletar escala
const deleteScale = async (req, res) => {
  try {
    const { id } = req.params;

    const scale = await Scale.findByIdAndDelete(id);

    if (!scale) {
      return res.status(404).json({
        success: false,
        message: 'Escala não encontrada'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Escala deletada com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar escala',
      error: error.message
    });
  }
};

// Obter próximo responsável
const getNextResponsible = async (req, res) => {
  try {
    const today = new Date();
    const week = Math.ceil((today.getDate() + new Date(today.getFullYear(), today.getMonth(), 1).getDay()) / 7);
    const year = today.getFullYear();

    const scale = await Scale.findOne({
      week,
      year,
      status: 'ativo'
    }).populate('resident', 'name email apartment phone');

    if (!scale) {
      return res.status(404).json({
        success: false,
        message: 'Próximo responsável não definido'
      });
    }

    res.status(200).json({
      success: true,
      nextResponsible: scale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar próximo responsável',
      error: error.message
    });
  }
};

module.exports = {
  createScale,
  getCurrentScale,
  listScalesByPeriod,
  updateScale,
  deleteScale,
  getNextResponsible
};
