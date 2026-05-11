const Resident = require('../models/Resident');
const CleaningRecord = require('../models/CleaningRecord');
const Scale = require('../models/Scale');
const Notification = require('../models/Notification');

// Gerenciar moradores - listar
const listResidents = async (req, res) => {
  try {
    const { role, isActive, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (role) filter.role = role;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const skip = (page - 1) * limit;

    const residents = await Resident.find(filter)
      .select('-password')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Resident.countDocuments(filter);

    res.status(200).json({
      success: true,
      residents,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao listar moradores',
      error: error.message
    });
  }
};

// Promover a admin
const promoteToAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const resident = await Resident.findByIdAndUpdate(
      id,
      { role: 'admin' },
      { new: true }
    ).select('-password');

    if (!resident) {
      return res.status(404).json({
        success: false,
        message: 'Morador não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Morador promovido a administrador',
      resident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao promover morador',
      error: error.message
    });
  }
};

// Desativar morador
const deactivateResident = async (req, res) => {
  try {
    const { id } = req.params;

    const resident = await Resident.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    ).select('-password');

    if (!resident) {
      return res.status(404).json({
        success: false,
        message: 'Morador não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Morador desativado',
      resident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao desativar morador',
      error: error.message
    });
  }
};

// Ativar morador
const activateResident = async (req, res) => {
  try {
    const { id } = req.params;

    const resident = await Resident.findByIdAndUpdate(
      id,
      { isActive: true },
      { new: true }
    ).select('-password');

    if (!resident) {
      return res.status(404).json({
        success: false,
        message: 'Morador não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Morador ativado',
      resident
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao ativar morador',
      error: error.message
    });
  }
};

// Deletar registro de limpeza
const deleteCleaningRecord = async (req, res) => {
  try {
    const { id } = req.params;

    const record = await CleaningRecord.findByIdAndDelete(id);

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Registro não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Registro deletado com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar registro',
      error: error.message
    });
  }
};

// Reatribuir escala
const reassignScale = async (req, res) => {
  try {
    const { scaleId } = req.params;
    const { newResident } = req.body;

    const scale = await Scale.findById(scaleId);
    if (!scale) {
      return res.status(404).json({
        success: false,
        message: 'Escala não encontrada'
      });
    }

    const oldResident = scale.resident;
    scale.resident = newResident;
    await scale.save();
    await scale.populate('resident', 'name email');

    // Notificar novo responsável
    await Notification.create({
      resident: newResident,
      type: 'alteracao',
      title: 'Escala Realocada',
      message: `Você foi designado para limpar ${scale.areas.join(', ')} na semana ${scale.week}.`,
      relatedScale: scale._id,
      channels: { system: true }
    });

    res.status(200).json({
      success: true,
      message: 'Escala reatribuída com sucesso',
      scale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao reatribuir escala',
      error: error.message
    });
  }
};

// Relatório geral
const getGeneralReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    let filter = {};
    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const totalRecords = await CleaningRecord.countDocuments(filter);
    const completedRecords = await CleaningRecord.countDocuments({
      ...filter,
      status: 'concluído'
    });
    const lateRecords = await CleaningRecord.countDocuments({
      ...filter,
      status: 'atrasado'
    });
    const totalResidents = await Resident.countDocuments({ isActive: true });

    const report = {
      period: {
        start: startDate || 'N/A',
        end: endDate || 'N/A'
      },
      statistics: {
        totalRecords,
        completedRecords,
        lateRecords,
        completionRate: ((completedRecords / totalRecords) * 100).toFixed(2) + '%',
        totalResidents
      }
    };

    res.status(200).json({
      success: true,
      report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao gerar relatório',
      error: error.message
    });
  }
};

module.exports = {
  listResidents,
  promoteToAdmin,
  deactivateResident,
  activateResident,
  deleteCleaningRecord,
  reassignScale,
  getGeneralReport
};
