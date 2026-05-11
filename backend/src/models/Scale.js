const mongoose = require('mongoose');

const scaleSchema = new mongoose.Schema({
  week: {
    type: Number,
    required: true,
    min: 1,
    max: 52
  },
  year: {
    type: Number,
    required: true
  },
  resident: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident',
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  frequency: {
    type: String,
    enum: ['semanal', 'quinzenal', 'mensal'],
    default: 'semanal'
  },
  areas: {
    type: [String],
    default: ['escadas', 'corredor', 'área comum']
  },
  status: {
    type: String,
    enum: ['ativo', 'concluído', 'cancelado'],
    default: 'ativo'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Índices para consultas rápidas
scaleSchema.index({ week: 1, year: 1, resident: 1 });
scaleSchema.index({ resident: 1, status: 1 });

module.exports = mongoose.model('Scale', scaleSchema);
