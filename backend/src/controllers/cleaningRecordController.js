const CleaningRecord = require('../models/CleaningRecord');
const Scale = require('../models/Scale');
const Notification = require('../models/Notification');

// Criar novo registro de limpeza
const createCleaningRecord = async (req, res) => {
  try {
    const { scale, week, year } = req.body;

    const scaleData = await Scale.findById(scale);
    if (!scaleData) {
      return res.status(404).json({
        success: false,
        message: 'Escala não encontrada'
      });
    }

    const cleaningRecord = new CleaningRecord({
      scale,
      resident: scaleData.resident,
      week,
      year,
      status: 'em-andamento'
    });

    await cleaningRecord.save();
    await cleaningRecord.populate('resident', 'name email');

    res.status(201).json({
      success: true,
      message: 'Registro de limpeza criado',
      cleaningRecord
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao criar registro',
      error: error.message
    });
  }
};

// Upload de fotos
const uploadPhotos = async (req, res) => {
  try {
    const { id } = req.params;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Nenhuma foto enviada'
      });
    }

    const record = await CleaningRecord.findById(id);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Registro não encontrado'
      });
    }

    // Aqui você integraria com Firebase ou AWS S3
    // Por enquanto, apenas simular o armazenamento
    const photos = files.map(file => ({
      url: `/uploads/${file.filename}`,
      uploadedAt: new Date()
    }));

    record.photos.push(...photos);
    await record.save();

    res.status(200).json({
      success: true,
      message: 'Fotos enviadas com sucesso',
      photos: record.photos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao fazer upload',
      error: error.message
    });
  }
};

// Confirmar limpeza
const confirmCleaning = async (req, res) => {
  try {
    const { id } = req.params;
    const { observations, confirmationText } = req.body;

    const record = await CleaningRecord.findById(id);
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Registro não encontrado'
      });
    }

    if (record.photos.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'É necessário enviar pelo menos uma foto'
      });
    }

    const now = new Date();
    record.status = 'concluído';
    record.completedAt = now;
    record.completedTime = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    record.observations = observations || '';
    record.confirmation = {
      text: confirmationText || 'Confirmo que realizei a limpeza das escadas.',
      confirmedAt: now,
      confirmed: true
    };
    record.approvalStatus = 'pendente';

    await record.save();
    await record.populate('resident', 'name email');

    res.status(200).json({
      success: true,
      message: 'Limpeza confirmada com sucesso',
      cleaningRecord: record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao confirmar limpeza',
      error: error.message
    });
  }
};

// Listar registros com filtros
const listRecords = async (req, res) => {
  try {
    const { resident, week, year, status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (resident) filter.resident = resident;
    if (week) filter.week = parseInt(week);
    if (year) filter.year = parseInt(year);
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const records = await CleaningRecord.find(filter)
      .populate('resident', 'name email apartment')
      .populate('scale', 'areas')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await CleaningRecord.countDocuments(filter);

    res.status(200).json({
      success: true,
      records,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao listar registros',
      error: error.message
    });
  }
};

// Obter detalhes do registro
const getRecord = async (req, res) => {
  try {
    const { id } = req.params;

    const record = await CleaningRecord.findById(id)
      .populate('resident', 'name email apartment phone')
      .populate('scale', 'areas')
      .populate('approvedBy', 'name email');

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Registro não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao obter registro',
      error: error.message
    });
  }
};

// Aprovar registro (Admin)
const approveRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    const record = await CleaningRecord.findByIdAndUpdate(
      id,
      {
        approvalStatus: 'aprovado',
        approvedBy: req.user.id,
        approvalNotes: notes || '',
        approvalDate: new Date()
      },
      { new: true }
    ).populate('resident', 'name email');

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Registro não encontrado'
      });
    }

    // Notificar morador
    await Notification.create({
      resident: record.resident._id,
      type: 'aprovacao',
      title: 'Limpeza Aprovada',
      message: 'Sua limpeza foi aprovada pelo administrador!',
      relatedCleaningRecord: record._id,
      channels: { system: true }
    });

    res.status(200).json({
      success: true,
      message: 'Registro aprovado',
      record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao aprovar registro',
      error: error.message
    });
  }
};

// Rejeitar registro (Admin)
const rejectRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    const record = await CleaningRecord.findByIdAndUpdate(
      id,
      {
        approvalStatus: 'rejeitado',
        approvedBy: req.user.id,
        approvalNotes: notes || '',
        approvalDate: new Date(),
        status: 'rejeitado'
      },
      { new: true }
    ).populate('resident', 'name email');

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Registro não encontrado'
      });
    }

    // Notificar morador
    await Notification.create({
      resident: record.resident._id,
      type: 'rejeicao',
      title: 'Limpeza Rejeitada',
      message: `Sua limpeza foi rejeitada. Motivo: ${notes || 'Padrão não atendido'}`,
      relatedCleaningRecord: record._id,
      channels: { system: true }
    });

    res.status(200).json({
      success: true,
      message: 'Registro rejeitado',
      record
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao rejeitar registro',
      error: error.message
    });
  }
};

module.exports = {
  createCleaningRecord,
  uploadPhotos,
  confirmCleaning,
  listRecords,
  getRecord,
  approveRecord,
  rejectRecord
};
